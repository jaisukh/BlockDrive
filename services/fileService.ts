import type { FileMetadata } from "@/types/file";
import { encryptFile, decryptFile } from "@/lib/encryption";
import { uploadToPinata, getIpfsGatewayUrl } from "@/lib/ipfs";
import { saveFileMetadata, getFilesByWallet } from "@/lib/firebase";

/**
 * Fetch encrypted content from IPFS, decrypt in browser, and trigger download of the original file.
 */
export async function downloadFile(
  cid: string,
  fileName: string,
  walletAddress: string
): Promise<void> {
  const url = getIpfsGatewayUrl(cid);
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch file from IPFS");
  const ciphertext = await res.text();
  const decrypted = decryptFile(ciphertext, walletAddress);
  const blob = new Blob([decrypted], { type: "application/octet-stream" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(a.href);
}

/**
 * Encrypt file in browser, upload to IPFS via Pinata, save metadata to Firestore.
 */
export async function uploadFile(file: File, walletAddress: string): Promise<FileMetadata> {
  const buffer = await file.arrayBuffer();
  const encrypted = encryptFile(buffer, walletAddress);
  const blob = new Blob([encrypted], { type: "application/octet-stream" });
  const cid = await uploadToPinata(blob, file.name);

  const metadata: FileMetadata = {
    walletAddress,
    fileName: file.name,
    cid,
    uploadTimestamp: Date.now(),
    fileSize: file.size,
  };

  const id = await saveFileMetadata(metadata);
  return { ...metadata, id };
}

/**
 * Fetch all file metadata for a wallet from Firestore.
 */
export async function fetchUserFiles(walletAddress: string): Promise<FileMetadata[]> {
  return getFilesByWallet(walletAddress);
}
