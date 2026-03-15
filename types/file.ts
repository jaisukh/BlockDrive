/**
 * File metadata stored in Firestore and used across the app
 */
export interface FileMetadata {
  id?: string;
  walletAddress: string;
  fileName: string;
  cid: string;
  uploadTimestamp: number;
  fileSize: number;
}

/**
 * Payload for uploading a file (before encryption/IPFS)
 */
export interface UploadPayload {
  file: File;
  walletAddress: string;
}
