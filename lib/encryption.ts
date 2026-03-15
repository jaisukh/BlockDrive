import CryptoJS from "crypto-js";

const ENCRYPTION_KEY_PREFIX = "blockdrive-v1";

/**
 * Derive a deterministic encryption key from the wallet address.
 * In production you might use a user-provided passphrase or key derived from a signature.
 */
function getEncryptionKey(walletAddress: string): string {
  return CryptoJS.SHA256(ENCRYPTION_KEY_PREFIX + walletAddress.toLowerCase()).toString();
}

/**
 * Encrypt file buffer in the browser using AES and the wallet-derived key.
 */
export function encryptFile(buffer: ArrayBuffer, walletAddress: string): string {
  const wordArray = CryptoJS.lib.WordArray.create(Array.from(new Uint8Array(buffer)));
  const key = getEncryptionKey(walletAddress);
  const encrypted = CryptoJS.AES.encrypt(wordArray, key).toString();
  return encrypted;
}

/**
 * Decrypt ciphertext back to binary and return as ArrayBuffer.
 */
export function decryptFile(ciphertext: string, walletAddress: string): ArrayBuffer {
  const key = getEncryptionKey(walletAddress);
  const decrypted = CryptoJS.AES.decrypt(ciphertext, key);
  const words = decrypted.words;
  const sigBytes = decrypted.sigBytes;
  const uint8 = new Uint8Array(words!.length * 4);
  for (let i = 0; i < sigBytes; i++) {
    uint8[i] = (words![i >>> 2]! >>> (24 - (i % 4) * 8)) & 0xff;
  }
  return uint8.slice(0, sigBytes).buffer;
}
