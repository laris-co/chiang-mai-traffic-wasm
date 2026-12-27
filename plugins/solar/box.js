// SPDX-License-Identifier: MIT
// The lock on the black box: AES-256-GCM of the browser's own WebCrypto. The same file runs in a browser and in Bun or Node.
//
//   sealBox(bytes, secret) -> the locked box      openBox(box, secret) -> the bytes, or an error when the secret is wrong or a byte was changed
// secret: 32 bytes (a key), or words, from which a key is made with PBKDF2.
//
// Layout: "SKYBOX1" and one byte for the kind of secret (0 key, 1 words) · 16 bytes salt · 12 bytes nonce · the locked bytes with their 16 byte seal.
// The first 36 bytes are readable, but sealed too: changing them breaks the seal.
//
// What it is good for: the file may lie on any server, and only who has the secret can run it. What it cannot do: hide the program from somebody
// who has the secret. A browser that can run it can also save it.
const MARK = new TextEncoder().encode("SKYBOX1"), HEAD = 36, ROUNDS = 600000;
async function keyOf(secret, salt) {
  if (typeof secret !== "string") { if (secret.length !== 32) throw new Error("a key has 32 bytes"); return crypto.subtle.importKey("raw", secret, "AES-GCM", false, ["encrypt", "decrypt"]); }
  const words = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ROUNDS }, words, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
export async function sealBox(bytes, secret) {
  const head = new Uint8Array(HEAD); head.set(MARK); head[7] = typeof secret === "string" ? 1 : 0; crypto.getRandomValues(head.subarray(8));
  const locked = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: head.subarray(24), additionalData: head }, await keyOf(secret, head.subarray(8, 24)), bytes)), box = new Uint8Array(HEAD + locked.length);
  box.set(head); box.set(locked, HEAD); return box;
}
export async function openBox(box, secret) {
  if (box.length < HEAD + 16 || MARK.some((b, i) => box[i] !== b)) throw new Error("not a sky box");
  if (box[7] !== (typeof secret === "string" ? 1 : 0)) throw new Error(box[7] ? "this box opens with words" : "this box opens with a key");
  const head = box.slice(0, HEAD);
  try { return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: head.subarray(24), additionalData: head }, await keyOf(secret, head.subarray(8, 24)), box.slice(HEAD))); }
  catch { throw new Error("wrong key, or the box was changed"); }
}
