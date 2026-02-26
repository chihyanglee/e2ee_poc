// Convert base64 to ArrayBuffer
export function base64ToArrayBuffer(base64) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

// Convert ArrayBuffer to base64
export function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

// Generate AES key
export async function generateAESKey() {
  return crypto.subtle.generateKey({ name: 'AES-CBC', length: 256 }, true, ['encrypt', 'decrypt']);
}

// Export AES key as raw ArrayBuffer
export async function exportAESKey(key) {
  return await crypto.subtle.exportKey('raw', key);
}

// AES encrypt
export async function encryptAES(text, key) {
  const iv = crypto.getRandomValues(new Uint8Array(16));
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const encrypted = await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, key, data);
  return {
    data: arrayBufferToBase64(encrypted),
    iv: arrayBufferToBase64(iv),
  };
}

// AES decrypt
export async function decryptAES(base64, key, ivBase64) {
  const encrypted = base64ToArrayBuffer(base64);
  const iv = base64ToArrayBuffer(ivBase64);
  const decrypted = await crypto.subtle.decrypt({ name: 'AES-CBC', iv }, key, encrypted);
  return new TextDecoder().decode(decrypted);
}
