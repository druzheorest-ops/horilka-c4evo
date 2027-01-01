// The Bluetooth connection to a real MC5000. It only moves bytes; what is sent is decided elsewhere.
(function (root) {
  "use strict";
  const SERVICE = 0xFFE0, CHAR = 0xFFE1;
  const supported = () => !!(root.navigator && navigator.bluetooth && navigator.bluetooth.requestDevice);

  // Opens the browser's device list. Must be called from a click.
  const choose = () => navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: [SERVICE] });

  const limit = (p, ms, text) => {
    let t; const late = new Promise((_, no) => { t = setTimeout(() => no(new Error(text)), ms); });
    return Promise.race([p, late]).finally(() => clearTimeout(t));
  };

  async function connect(device) {
    let ch = null, open = false;
    const link = { onData() {}, onClose() {} };
    const heard = (e) => {
      const v = e.target.value;
      link.onData(new Uint8Array(v.buffer.slice(v.byteOffset, v.byteOffset + v.byteLength)));
    };
    const closed = () => {
      device.removeEventListener("gattserverdisconnected", closed);
      if (ch) ch.removeEventListener("characteristicvaluechanged", heard);
      if (open) { open = false; link.onClose(); }
    };
    device.addEventListener("gattserverdisconnected", closed);
    try {
      await limit((async () => {
        const server = await device.gatt.connect();
        let service;
        try { service = await server.getPrimaryService(SERVICE); }
        catch (e) { throw new Error(e.name === "NotFoundError" ? "This device is not a SkyRC charger." : e.message); }
        ch = await service.getCharacteristic(CHAR);
        ch.addEventListener("characteristicvaluechanged", heard);
        await ch.startNotifications();
      })(), 20000, "Connecting took too long.");
    } catch (e) { closed(); try { device.gatt.disconnect(); } catch (x) {} throw e; }
    open = true;
    const quick = ch.properties.writeWithoutResponse;
    link.write = (b) => {
      if (!open) return Promise.reject(new Error("not connected"));
      return limit(quick ? ch.writeValueWithoutResponse(b) : ch.writeValueWithResponse(b), 5000, "sending took too long");
    };
    link.close = () => { try { device.gatt.disconnect(); } catch (e) {} closed(); };
    await new Promise((r) => setTimeout(r, 300));
    if (!open) throw new Error("The charger closed the connection.");
    return link;
  }
  root.MC5000Ble = { supported, choose, connect };
})(typeof window !== "undefined" ? window : globalThis);
