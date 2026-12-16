// RadDesk report check (version 0.3). Runs only in the reader's browser: the part of the address after "#"
// is never sent to the website. Same rules as radreport/core/report/verification.py.
(function (root) {
  "use strict";

  function fromB64url(text) {
    const b64 = text.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((text.length + 3) % 4);
    const binary = (typeof atob === "function") ? atob(b64) : Buffer.from(b64, "base64").toString("binary");
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  async function doctorCode(publicKey, subtle) {
    const digest = new Uint8Array(await subtle.digest("SHA-256", publicKey));
    const hex = Array.from(digest.slice(0, 8), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    return hex.match(/.{4}/g).join("-");
  }

  async function verifyEd25519(publicKey, signature, payload, subtle, nacl) {
    try {
      const key = await subtle.importKey("raw", publicKey, { name: "Ed25519" }, false, ["verify"]);
      return await subtle.verify({ name: "Ed25519" }, key, signature, payload);
    } catch (err) {
      if (nacl) return nacl.sign.detached.verify(payload, signature, publicKey);  // older browsers
      throw err;
    }
  }

  // -> {ok: true, data: {...}, code} | {ok: false, reason}
  async function checkFragment(fragment, subtle, nacl) {
    const parts = (fragment || "").replace(/^#/, "").split(".");
    if (parts.length !== 3) return { ok: false, reason: "missing" };
    let payload, signature, publicKey;
    try {
      [payload, signature, publicKey] = parts.map(fromB64url);
    } catch (err) {
      return { ok: false, reason: "damaged" };
    }
    if (signature.length !== 64 || publicKey.length !== 32) return { ok: false, reason: "damaged" };
    let valid;
    try {
      valid = await verifyEd25519(publicKey, signature, payload, subtle, nacl);
    } catch (err) {
      return { ok: false, reason: "unsupported" };
    }
    if (!valid) return { ok: false, reason: "invalid" };
    const data = JSON.parse(new TextDecoder().decode(payload));
    return { ok: true, data: data, code: await doctorCode(publicKey, subtle) };
  }

  root.RadDeskVerify = { checkFragment: checkFragment, fromB64url: fromB64url };
  if (typeof module !== "undefined") module.exports = root.RadDeskVerify;
})(typeof window !== "undefined" ? window : globalThis);
