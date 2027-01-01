"use strict";

// ---------- config ----------
const VID = 0x28E9, PID = 0x028A;
const PAGE = 128;
const GITHUB = "https://raw.githubusercontent.com/druzheorest-ops/horilka-c4evo/main/downloads/";
const GH_API = "https://api.github.com/repos/druzheorest-ops/horilka-c4evo/contents/downloads?ref=main";

// opcode table
const CMD = { TEST:0x00, QUERY:0xE0, APPUPDATE:0xF0, ERASE:0xF2, WRITE:0xF4,
              APPSUM:0xF6, REBOOT:0xFC, WRITEDATA:0x20, DATASUM:0x20 };

// ---------- logging ----------
const logEl = document.getElementById("log");
function log(msg, cls){ const d=document.createElement("div"); if(cls)d.className=cls;
  d.textContent=msg; logEl.appendChild(d); logEl.scrollTop=logEl.scrollHeight; }
let DEBUG = false;  // off by default: plain status only. "Details" checkbox turns it on.
function dbg(msg){ if(DEBUG) log(msg, "dim"); }
const toHex = a => Array.from(a).map(b=>b.toString(16).padStart(2,"0")).join(" ");

// ---------- .fwd codec (ported & verified against ISDT_C4EVO_2.0.0.6) ----------
const HDR = 32, INFO_VEC = 40, MAGIC = 0xAA55CC33>>>0, DEVID = "C4EVO";
class Firmware {
  constructor(buf){
    this.raw = new Uint8Array(buf);
    if(this.raw.length < HDR) throw new Error("file smaller than 32-byte header");
    const dv = new DataView(this.raw.buffer, this.raw.byteOffset, this.raw.length);
    const g = o => dv.getUint32(o, true);
    this.h = { EncryptionKey:g(0), FileCheckSum:g(4), AppStorageOffset:g(8),
               DataStorageOffset:g(12), AppSize:g(16), DataSize:g(20),
               OrigBaud:g(24), RapidBaud:g(28) };
    this.end = HDR + this.h.AppSize + this.h.DataSize;
    if(this.end > this.raw.length) throw new Error("header AppSize+DataSize runs past end of file");
    this.dec = this._decrypt();
    this.computed = this._sum(HDR, this.end);
    this.checksumOk = (this.computed === this.h.FileCheckSum);
    this.info = this._info();
  }
  _decrypt(){
    const out = this.raw.slice();
    const dv = new DataView(out.buffer, out.byteOffset, out.length);
    let key = this.h.FileCheckSum>>>0, step = this.h.EncryptionKey>>>0;
    for(let o=HDR; o+4<=this.end; o+=4){
      let v = dv.getUint32(o, true);
      v = (v ^ key) >>> 0;
      key = ((key + step) >>> 0) ^ step; key = key >>> 0;
      dv.setUint32(o, v>>>0, true);
    }
    return out;
  }
  _sum(start, end){
    const dv = new DataView(this.dec.buffer, this.dec.byteOffset, this.dec.length);
    let s = 0; for(let o=start; o+4<=end; o+=4) s = (s + dv.getUint32(o, true)) >>> 0;
    return s>>>0;
  }
  _info(){
    const dv = new DataView(this.dec.buffer, this.dec.byteOffset, this.dec.length);
    const ptr = dv.getUint32(HDR + INFO_VEC, true);
    if(ptr===0 || ptr===0xFFFFFFFF) throw new Error("info-table pointer empty");
    const rel = ptr - this.h.AppStorageOffset;
    if(rel<0 || rel>this.h.AppSize) throw new Error("info-table pointer out of range");
    const off = HDR + rel;
    const did = Array.from(this.dec.slice(off+4, off+12));
    const z = did.indexOf(0); const name = String.fromCharCode(...did.slice(0, z<0?8:z));
    return {
      magic: dv.getUint32(off, true)>>>0,
      deviceId: name,
      hw: Array.from(this.dec.slice(off+12, off+16)).join("."),
      sw: Array.from(this.dec.slice(off+16, off+20)).join("."),
      appStart: dv.getUint32(off+20, true),
      appSize: dv.getUint32(off+24, true),
    };
  }
  get appStorageOffset(){ return this.h.AppStorageOffset; }
  get appSize(){ return this.h.AppSize; }
  get pages(){ return Math.ceil(this.appSize / PAGE); }
  appPage(addr){
    const base = HDR + (addr - this.h.AppStorageOffset);
    const out = new Uint8Array(PAGE);
    for(let i=0;i<PAGE;i++) out[i] = (base+i < this.dec.length) ? this.dec[base+i] : 0;
    return out;
  }
  appChecksum(){ return this._sum(HDR, HDR + this.appSize); }
  validate(){
    const p=[];
    if(!this.checksumOk) p.push(`file checksum mismatch (header ${hex(this.h.FileCheckSum)}, computed ${hex(this.computed)})`);
    if(this.info.magic!==MAGIC) p.push(`info-block magic ${hex(this.info.magic)}, expected ${hex(MAGIC)}`);
    if(!this.info.deviceId.startsWith(DEVID)) p.push(`device id "${this.info.deviceId}", expected C4EVO`);
    if(this.appSize>this.info.appSize) p.push(`app size ${this.appSize} larger than partition ${this.info.appSize}`);
    return p;
  }
  async imageSha(){
    const bytes = this.dec.slice(HDR, HDR+this.appSize);
    const d = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(d)).map(b=>b.toString(16).padStart(2,"0")).join("");
  }
}
function hex(v){ return "0x"+(v>>>0).toString(16).toUpperCase().padStart(8,"0"); }
function le32(v){ return [v&0xFF,(v>>>8)&0xFF,(v>>>16)&0xFF,(v>>>24)&0xFF]; }

// ---------- framing (identical to isdttool / stock ConstructTxDataFrame) ----------
function buildFrame(payload){
  const out=[0xAA,0x12]; let len=payload.length&0xFF; let chk=(0x12+len)&0xFF;
  const emit=b=>{ out.push(b); if(b===0xAA) out.push(0xAA); };
  emit(len);
  for(const b of payload){ chk=(chk+b)&0xFF; emit(b&0xFF); }
  emit(chk);
  return out;
}
// device -> PC parser; expected address 0x21
class RxParser{
  constructor(){ this.reset(); }
  reset(){ this.st=0; this.sync=0; this.len=0; this.rem=0; this.chk=0; this.buf=[]; }
  feedByte(b){
    if(b===0xAA){ this.sync=(this.sync+1)&0xFF; if(this.sync&1) return null; }
    else if(this.sync&1){ this.st=1; this.sync=0; }
    return this._disp(b);
  }
  _disp(b){
    if(this.st===1){ if(b===0x21){ this.chk=b; this.st=2; } else this.st=0; }
    else if(this.st===2){ this.len=b; this.rem=b; this.chk=(this.chk+b)&0xFF; this.buf=[]; this.st=b?3:4; }
    else if(this.st===3){ this.buf.push(b); this.chk=(this.chk+b)&0xFF; if(--this.rem<=0) this.st=4; }
    else if(this.st===4){ this.st=0; if(b===this.chk) return this.buf.slice(); }
    return null;
  }
  feed(bytes){ for(const b of bytes){ const p=this.feedByte(b); if(p) return p; } return null; }
}

// ---------- WebHID transport ----------
// Ported from the fridayhobby "UNKNOWN FIRMWARE UPDATER" WebHID flasher's design:
// one PERSISTENT parser fed synchronously inside the inputreport handler, and a
// SINGLE waiter that resolves the instant a complete response frame arrives — no
// queue, no setTimeout polling, no duplicate listener. This is what makes it fast;
// the write protocol itself is lock-step (one packet per ack), same as the stock app.
function reportByteLen(report){
  let bits=0; for(const it of report.items||[]) bits += (it.reportSize||0)*(it.reportCount||0);
  return Math.ceil(bits/8);
}
const sleep = ms => new Promise(r=>setTimeout(r,ms));
class HidTransport{
  constructor(device){
    this.dev = device;
    this.gotAnyInput = false;
    this.quiet = false;
    // persistent device->PC parser state (0xAA single preamble, addr 0x21, 0xAA-stuffed)
    this._st=0; this._sync=0; this._len=0; this._rem=0; this._sum=0; this._buf=new Uint8Array(512); this._bp=0;
    this._pending=null;   // { expectedCmd, timer, resolve, reject }
    this._onInput = (e)=>{
      this.gotAnyInput = true;
      const dv=e.data, rid=e.reportId||0;
      const s=new Uint8Array(dv.buffer, dv.byteOffset, dv.byteLength);
      if(!(rid===2||rid===1||rid===0)) return;
      let off=1, cnt=0;
      if(rid===0 && s.length===64 && s[0]===2 && s[1]>=1 && s[1]<=62){ cnt=s[1]; off=2; }
      else if(s.length>=2 && s[0]>=1 && s[0]<=s.length-1){ cnt=s[0]; off=1; }
      else if(s.length>=4 && s[0]===0xAA && s[1]===0x21){ cnt=s.length; off=0; }
      if(!this.quiet) dbg("  « in id="+rid+" ["+toHex(s.slice(0, Math.min(12,s.length)))+" …]");
      for(let i=0;i<cnt && (off+i)<s.length;i++) this._rx(s[off+i]);
    };
    this._attach();
    this._detect();
  }
  _attach(){ try{ this.dev.removeEventListener("inputreport", this._onInput); }catch(e){} this.dev.addEventListener("inputreport", this._onInput); }
  close(){ try{ this.dev.removeEventListener("inputreport", this._onInput); }catch(e){} if(this._pending){ clearTimeout(this._pending.timer); this._pending=null; } }
  _detect(){
    this.outId = 1; this.outLen = 63; let found=false;
    for(const c of this.dev.collections||[]){
      dbg("collection usagePage=0x"+(c.usagePage||0).toString(16)+" usage=0x"+(c.usage||0).toString(16));
      for(const r of c.outputReports||[]){
        const bl=reportByteLen(r); dbg("  output report id="+r.reportId+" bytes="+bl);
        if(!found){ this.outId=r.reportId; this.outLen=(bl>=32&&bl<=64?bl:(r.reportId===0?64:63)); found=true; }
      }
      for(const r of c.inputReports||[]) dbg("  input  report id="+r.reportId+" bytes="+reportByteLen(r));
    }
    dbg("using output report id="+this.outId+" payloadLen="+this.outLen);
  }
  resetRx(){ this._st=0; this._sync=0; }
  _rx(b){
    if(b===0xAA){ this._sync=(this._sync+1)&0xFF; if(this._sync&1) return; }
    else { if(this._sync&1) this._st=1; this._sync=0; }
    switch(this._st){
      case 1: if(b===0x21){ this._sum=0x21; this._st=2; } else this._st=0; break;
      case 2: this._len=this._rem=b&0xFF; this._sum=(this._sum+b)&0xFF; this._bp=0; this._st=(b===0?4:3); break;
      case 3: if(this._bp<512) this._buf[this._bp++]=b; this._sum=(this._sum+b)&0xFF; if(--this._rem<=0) this._st=4; break;
      case 4: this._st=0; if((b&0xFF)===(this._sum&0xFF)) this._deliver(this._buf.slice(0,this._len)); break;
      default: this._st=0;
    }
  }
  _deliver(frame){
    const p=this._pending;
    if(p && (p.expectedCmd==null || frame[0]===p.expectedCmd)){
      this._pending=null; clearTimeout(p.timer); p.resolve(frame);
    }
  }
  _arm(expectedCmd, timeout){
    if(this._pending){ clearTimeout(this._pending.timer); this._pending=null; }
    const obj={expectedCmd, timer:null, resolve:null, reject:null};
    const promise=new Promise((res,rej)=>{ obj.resolve=res; obj.reject=rej; });
    const setT=(t)=>{ obj.timer=setTimeout(()=>{ if(this._pending===obj) this._pending=null;
      obj.reject(new Error("timeout waiting for ACK 0x"+((expectedCmd==null?0:expectedCmd)>>>0).toString(16).toUpperCase())); }, t); };
    this._pending=obj; setT(timeout);
    return { promise, rearm:(t)=>{ if(this._pending!==obj) return; clearTimeout(obj.timer); setT(t); } };
  }
  // send ONE HID report carrying frame bytes [pos ..], return the new pos
  async _sendPacket(frame, pos){
    const n=this.outLen, o=Math.min(n-1, frame.length-pos);
    const rep=new Uint8Array(n); rep[0]=o;
    for(let a=0;a<o;a++) rep[1+a]=frame[pos+a]&0xFF;
    if(!this.quiet) dbg("  » pkt id="+this.outId+" n="+o+" ["+toHex(frame.slice(pos,pos+Math.min(10,o)))+" …]");
    await this.dev.sendReport(this.outId, rep);
    return pos+o;
  }
  // single-packet command: send the (short) frame, wait for one matching ACK frame
  async transact(payload, expectedCmd, ackTimeout=2500){
    const frame=buildFrame(payload), sendTimeout=1500;
    let lastErr=null;
    for(let attempt=1; attempt<=2; attempt++){
      try{
        this.resetRx();
        const w=this._arm(expectedCmd, sendTimeout+ackTimeout); w.promise.catch(()=>{});
        let pos=0; do{ pos=await this._sendPacket(frame,pos); }while(pos<frame.length);
        w.rearm(ackTimeout);
        return await w.promise;
      }catch(e){ lastErr=e; if(attempt<2) await sleep(60); }
    }
    throw lastErr || new Error("command failed");
  }
  // lock-step page write (port of writeAppPage128 `w`): send a packet, wait for 0xF5,
  // status[6]==1 -> send next packet, ==0 -> page committed.
  async writePage(addr, data128){
    const payload=new Uint8Array(134);
    payload[0]=0xF4; payload[1]=0;
    payload[2]=addr&0xFF; payload[3]=(addr>>>8)&0xFF; payload[4]=(addr>>>16)&0xFF; payload[5]=(addr>>>24)&0xFF;
    payload.set(data128,6);
    const frame=buildFrame(payload), sendTimeout=1500, ackTimeout=2500;
    let lastErr=null;
    for(let attempt=1; attempt<=3; attempt++){
      try{
        this.resetRx();
        let pos=0;
        for(;;){
          const w=this._arm(0xF5, sendTimeout+ackTimeout); w.promise.catch(()=>{});
          pos=await this._sendPacket(frame,pos);
          w.rearm(ackTimeout);
          const rx=await w.promise;
          const status = rx.length>6 ? rx[6] : 255;
          if(status===0) return rx;                 // page committed
          if(status!==1 || !(pos<frame.length))
            throw new Error("page "+hex(addr)+" rejected (status 0x"+status.toString(16)+")");
          // status==1 and more bytes remain -> loop, send next packet
        }
      }catch(e){ lastErr=e; await sleep(40); }
    }
    throw lastErr || new Error("WriteApp failed at "+hex(addr));
  }
}

// ---------- flasher ----------
class Flasher{
  constructor(tr, onStage, onProgress){ this.tr=tr; this.onStage=onStage; this.onProgress=onProgress; }
  async testLinker(){
    // basic ping — answered in BOTH app and bootloader mode; tells "alive" from "not connected"
    try{ const rx = await this.tr.transact([CMD.TEST], 0x01, 800); return rx.length>=1 && rx[0]===0x01; }
    catch(e){ return false; }
  }
  async readInfo(){
    const rx = await this.tr.transact([CMD.QUERY], 0xE1, 2000);
    if(!(rx.length>=1 && rx[0]===0xE1)) throw new Error("query device failed");
    return rx;
  }
  async appUpdate(){
    const rx = await this.tr.transact([CMD.APPUPDATE,0xAC], 0xF1, 3500);
    if(!(rx.length>=1 && rx[0]===0xF1)) throw new Error("reboot to bootloader failed");
    const s = rx.length>1?rx[1]:0;
    if(s===1) throw new Error("device busy — stop the current task and retry");
    if(s===2||s===3) throw new Error("remove the battery and retry");
    if(s===4) throw new Error("wait for the self-test to finish and retry");
  }
  async erase(fw){
    const rx = await this.tr.transact([CMD.ERASE,0x00,...le32(fw.info.appStart),...le32(fw.info.appSize)], 0xF3, 18000);
    if(!(rx.length>=1 && rx[0]===0xF3) || (rx.length>=3 && rx[2]!==0)) throw new Error("erase failed");
  }
  async writeApp(fw){
    const t = this.tr;
    const base = fw.info.appStart;           // AppStartAddress (on-wire write base)
    const total = fw.appSize;
    const pages = Math.ceil(total / PAGE);
    for(let e=0;e<pages;e++){
      const off = PAGE*e;
      const addr = (base + off) >>> 0;
      // verbose only on page 0, every 250th, and the last — matches the reference flasher
      t.quiet = !(e===0 || (e+1)%250===0 || e===pages-1);
      await t.writePage(addr, fw.appPage(fw.appStorageOffset + off));
      if(e===0 || (e+1)%16===0 || e===pages-1)
        this.onProgress(Math.min(off+PAGE, total), total);
    }
    t.quiet = false;
    log(`All ${pages} pages written. Verifying the whole image…`, "dim");
    const rx = await t.transact([CMD.APPSUM,0x35,0x00,...le32(fw.info.appStart),...le32(fw.appSize),...le32(fw.appChecksum())], 0xF7, 12000);
    if(!(rx.length>=1 && rx[0]===0xF7) || (rx.length>=3 && rx[2]!==0))
      throw new Error("verification failed — the flash checksum didn't match");
    log("Checksum verified — image is intact.", "ok");
  }
  async reboot(){
    try{ await this.tr.transact([CMD.REBOOT,0xCA], 0xFD, 2500); }catch(e){ /* device reboots; ack may not arrive */ }
  }
}

// ---------- UI state ----------
let device=null, transport=null, fw=null, manifest=null;
const $ = id => document.getElementById(id);

if(!("hid" in navigator)){ $("nowebhid").style.display="block"; }

function setStage(s){ $("stage").textContent=s; if(s) log(s,"dim"); }
function setDevice(connected, label){
  $("devDot").className = "dot"+(connected?" on":"");
  $("devLbl").textContent = label;
  $("btnInfo").disabled = !connected;
  refreshFlashBtn();
}
function refreshFlashBtn(){
  $("btnFlash").disabled = !(device && device.opened && fw && fw.validate().length===0);
}
function markConnected(d, label){
  if(transport){ try{ transport.close(); }catch(e){} }
  device = d; transport = new HidTransport(device);
  setDevice(true, label || "ISDT C4 Evo / Kyosho Evo — connected");
}
function markDisconnected(reason){
  if(transport){ try{ transport.close(); }catch(e){} }
  transport = null; device = null;
  setDevice(false, reason || "No charger connected");
}
// Parse the QueryDevice (0xE1) reply. Byte layout from the reverse-engineered
// queryDeviceInfo: rx[0]=0xE1, [1..8]=device id, [9..12]=hardware version,
// [13..16]=bootloader version, [17..20]=application (firmware) version.
function parseInfo(rx){
  const ver=(i)=> rx.length>=i+4 ? rx[i]+"."+rx[i+1]+"."+rx[i+2]+"."+rx[i+3] : null;
  const valid=(i)=> rx.length>=i+4
    && !(rx[i]===0xFF&&rx[i+1]===0xFF&&rx[i+2]===0xFF&&rx[i+3]===0xFF)
    && !(rx[i]===0&&rx[i+1]===0&&rx[i+2]===0&&rx[i+3]===0);
  return { hw: ver(9), app: ver(17), appValid: valid(17) };
}
const DEV_NAME = "ISDT C4 Evo / Kyosho Evo";
// Query the connected charger and show its installed firmware version on the status line.
async function refreshVersion(){
  if(!transport) return;
  try{
    const rx = await (new Flasher(transport,()=>{},()=>{})).readInfo();
    const info = parseInfo(rx);
    if(info.appValid){
      setDevice(true, DEV_NAME+" — firmware "+info.app);
      log("Installed firmware: "+info.app, "ok");
    } else {
      setDevice(true, DEV_NAME+" — connected (firmware not reported)");
    }
    dbg("query raw: "+toHex(rx));
  }catch(e){
    // no app-mode reply usually means the charger is sitting in the bootloader
    setDevice(true, DEV_NAME+" — connected (bootloader)");
    dbg("version read failed: "+e.message);
  }
}
// Keep the UI honest about the cable: clear state the moment the charger goes away.
if("hid" in navigator){
  navigator.hid.addEventListener("disconnect", e=>{
    if(device && e.device===device){ markDisconnected("Charger unplugged"); log("Charger disconnected.","warn"); }
  });
  navigator.hid.addEventListener("connect", e=>{
    if(!device && e.device && e.device.vendorId===VID && e.device.productId===PID) tryAutoConnect();
  });
}
// log show/hide
$("logToggle").onclick = () => {
  const l=$("log"), hidden=l.style.display==="none";
  l.style.display = hidden?"":"none"; $("logToggle").textContent = hidden?"Hide":"Show";
};

// ---------- connect ----------
$("btnConnect").onclick = async ()=>{
  try{
    const list = await navigator.hid.requestDevice({ filters:[{vendorId:VID, productId:PID}] });
    if(!list.length){ log("No charger selected.","warn"); return; }
    const d = list[0];
    if(!d.opened) await d.open();
    markConnected(d);
    log("Charger connected.","ok");
    refreshVersion();
  }catch(e){ log("Couldn't connect to the charger.","err"); dbg("connect error: "+e.message); }
};

// Silent reconnect: once the device has been granted on this origin, getDevices()
// returns it without a prompt. Works best on a stable https origin (your site).
async function tryAutoConnect(){
  if(!("hid" in navigator)) return;
  try{
    const devs = await navigator.hid.getDevices();
    const d = devs.find(x=>x.vendorId===VID && x.productId===PID);
    if(d){
      if(!d.opened) await d.open();
      markConnected(d);
      log("Charger connected.","ok");
      refreshVersion();
    }
  }catch(e){ /* fall back to the Connect button */ }
}

$("btnInfo").onclick = async ()=>{
  if(!transport){ log("Connect the charger first.","warn"); return; }
  await refreshVersion();
};

// ---------- firmware load ----------
async function loadFw(buf, source){
  try{
    fw = new Firmware(buf);
  }catch(e){ fw=null; showFw(null, source, e.message); refreshFlashBtn(); log("Invalid .fwd: "+e.message,"err"); return; }
  await showFw(fw, source);
  const probs = fw.validate();
  if(probs.length){ log("Loaded "+source+" with WARNINGS:","warn"); probs.forEach(p=>log("  ! "+p,"err")); }
  else log("Loaded "+source+" — validated OK.","ok");
  refreshFlashBtn();
}
async function showFw(f, source, err){
  if(!f){ ["f_ver","f_dev","f_chk","f_sha"].forEach(id=>$(id).textContent="—");
    $("f_src").textContent=source; const w=$("fwWarn");
    if(err){ w.textContent="Invalid: "+err; w.style.display="block"; } else w.style.display="none"; return; }
  $("f_src").textContent=source;
  $("f_ver").textContent=f.info.sw;
  $("f_dev").textContent=f.info.deviceId;
  $("f_chk").textContent=f.checksumOk?"OK":"MISMATCH";
  $("f_chk").style.color=f.checksumOk?"var(--ok)":"var(--danger)";
  $("f_sha").textContent=(await f.imageSha()).slice(0,32)+"…";
  const probs=f.validate(); const w=$("fwWarn");
  if(probs.length){ w.textContent=probs.map(p=>"! "+p).join("\n"); w.style.display="block"; } else w.style.display="none";
}
$("file").onchange = async (e)=>{
  const file=e.target.files[0]; if(!file) return;
  await loadFw(await file.arrayBuffer(), "file: "+file.name);
};

// ---------- online versions (repo downloads/ folder) ----------
async function listVersions(){
  const r = await fetch(GH_API, {headers:{Accept:"application/vnd.github+json"}});
  if(!r.ok) throw new Error("GitHub API "+r.status);
  const data = await r.json();
  if(!Array.isArray(data)) throw new Error(data.message||"bad listing");
  return data.filter(e=>e.type==="file" && /\.(zip|fwd)$/i.test(e.name) && !/MC5000/i.test(e.name))
    .map(e=>({name:e.name, url:e.download_url, size:e.size,
             label:(e.name.match(/(\d+)[._](\d+)[._](\d+)[._](\d+)/)||[]).slice(1).join(".")||e.name.replace(/\.(zip|fwd)$/i,"")}))
    .sort((a,b)=>a.name<b.name?1:-1);
}
(async ()=>{ try{ manifest=await listVersions(); const sel=$("versions");
  sel.innerHTML=""; manifest.forEach((v,i)=>{ const o=document.createElement("option"); o.value=i; o.textContent=v.label; sel.appendChild(o); });
  // preselect from ?v= (e.g. flash.html?v=2.0.0.103 or ?v=103), set by the website's Flash online button
  const want=new URLSearchParams(location.search).get("v");
  if(want){ const w=want.replace(/\D/g,""); const i=manifest.findIndex(v=>{const l=v.label.replace(/\D/g,""); return v.label===want||l===w||l.endsWith(w);}); if(i>=0){ sel.value=i; log("Preselected "+manifest[i].label+".","dim"); } }
  log(manifest.length+" firmware versions available to download.","ok"); }
  catch(e){ log("Online list unavailable: "+e.message+" (use Open .fwd)","warn"); } })();

tryAutoConnect();   // reconnect silently if already granted

$("btnFetch").onclick = async ()=>{
  if(!manifest){ log("No online list.","warn"); return; }
  const v = manifest[+$("versions").value]; if(!v) return;
  try{
    log("Downloading "+v.name+"…","dim");
    const r = await fetch(v.url); const buf = await r.arrayBuffer();
    let bytes = new Uint8Array(buf);
    if(/\.zip$/i.test(v.name) || (bytes[0]===0x50&&bytes[1]===0x4B)){
      log("Unzipping…","dim"); bytes = await unzipSingleFwd(bytes);
    }
    await loadFw(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset+bytes.length), "online: "+v.label);
  }catch(e){ log("Download failed: "+e.message,"err"); }
};
// minimal single-file zip extractor (stored or deflate) for the .fwd inside
async function unzipSingleFwd(zip){
  const dv=new DataView(zip.buffer, zip.byteOffset, zip.length);
  // find local file headers (PK\x03\x04)
  for(let o=0;o+30<=zip.length;o++){
    if(dv.getUint32(o,true)!==0x04034b50) continue;
    const method=dv.getUint16(o+8,true);
    const compSize=dv.getUint32(o+18,true);
    const nameLen=dv.getUint16(o+26,true), extraLen=dv.getUint16(o+28,true);
    const name=new TextDecoder().decode(zip.slice(o+30,o+30+nameLen));
    const dataOff=o+30+nameLen+extraLen;
    if(!/\.fwd$/i.test(name)) continue;
    const comp=zip.slice(dataOff, dataOff+compSize);
    if(method===0) return comp; // stored
    // deflate -> use DecompressionStream
    const ds=new DecompressionStream("deflate-raw");
    const stream=new Response(comp).body.pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  throw new Error("no .fwd inside the zip");
}

// ---------- flash ----------
async function reacquire(timeoutMs){
  // after reboot to bootloader the device re-enumerates; re-open it from granted devices.
  const deadline=Date.now()+timeoutMs;
  while(Date.now()<deadline){
    const devs = await navigator.hid.getDevices();
    const d = devs.find(x=>x.vendorId===VID && x.productId===PID);
    if(d){ try{ if(!d.opened) await d.open(); return d; }catch(e){} }
    await new Promise(r=>setTimeout(r,400));
  }
  return null;
}
$("btnFlash").onclick = async ()=>{
  if(!(device && device.opened && fw && fw.validate().length===0)){
    if(!device) log("Connect the charger first.","warn");
    return;
  }
  $("btnFlash").disabled=true; $("btnConnect").disabled=true; $("btnInfo").disabled=true;
  $("bar").value=0;
  log("Flashing "+fw.info.sw+" to the charger.","warn");
  try{
    let fl = new Flasher(transport, setStage, (d,t)=>{ $("bar").value=Math.floor(d*100/t);
      $("stage").textContent=`Writing — ${Math.floor(d*100/t)}%`; });
    // liveness check first: tells "not connected / asleep" apart from "already in bootloader",
    // so we never start erasing a charger that isn't actually there.
    setStage("Checking charger");
    if(!(await fl.testLinker()) || !device){
      setStage("No charger");
      log("The charger isn't responding. Check the cable, make sure all batteries are removed, and reconnect.","err");
      $("btnConnect").disabled=false; $("btnInfo").disabled=!device; refreshFlashBtn();
      return;
    }
    let inBoot = false;
    try { await fl.readInfo(); }
    catch(e){ inBoot = true; dbg("no app-mode reply — treating as bootloader"); }
    if(!inBoot){
      setStage("Preparing charger");
      await fl.appUpdate();
      transport.close(); try{ await device.close(); }catch(e){}
      await new Promise(r=>setTimeout(r,1500));
      const d2 = await reacquire(12000);
      if(!d2) throw new Error("the charger didn't come back after restart — reconnect and try again");
      device=d2; transport=new HidTransport(device); fl.tr=transport;
      dbg("bootloader interface re-acquired");
    }
    setStage("Erasing"); await fl.erase(fw);
    setStage("Writing"); await fl.writeApp(fw);
    setStage("Finishing"); await fl.reboot();
    setStage("Done"); $("bar").value=100;
    log("Firmware updated successfully.","ok");
  }catch(e){ setStage("Failed"); log("Update failed: "+e.message,"err");
    dbg("If it stopped after Erase, the charger is in the bootloader and recoverable by re-flashing or the stock uploader."); }
  finally{ $("btnConnect").disabled=false; $("btnInfo").disabled=!device; refreshFlashBtn(); }
};