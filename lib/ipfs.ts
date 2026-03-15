import axios from "axios";

const PINATA_API = "https://api.pinata.cloud";

/**
 * Upload a blob (e.g. encrypted file) to IPFS via Pinata.
 * Requires env: NEXT_PUBLIC_PINATA_JWT or NEXT_PUBLIC_PINATA_API_KEY + NEXT_PUBLIC_PINATA_API_SECRET
 */
export async function uploadToPinata(blob: Blob, fileName?: string): Promise<string> {
  const formData = new FormData();
  formData.append("file", blob, fileName ?? "file");

  const jwt = process.env.NEXT_PUBLIC_PINATA_JWT;
  const apiKey = process.env.NEXT_PUBLIC_PINATA_API_KEY;
  const apiSecret = process.env.NEXT_PUBLIC_PINATA_API_SECRET;

  const headers: Record<string, string> = {};
  if (jwt) {
    headers.Authorization = `Bearer ${jwt}`;
  } else if (apiKey && apiSecret) {
    headers.pinata_api_key = apiKey;
    headers.pinata_secret_api_key = apiSecret;
  } else {
    throw new Error(
      "Pinata not configured. Set NEXT_PUBLIC_PINATA_JWT or NEXT_PUBLIC_PINATA_API_KEY and NEXT_PUBLIC_PINATA_API_SECRET"
    );
  }

  const { data } = await axios.post<{ IpfsHash: string }>(
    `${PINATA_API}/pinning/pinFileToIPFS`,
    formData,
    {
      headers: {
        ...headers,
        "Content-Type": "multipart/form-data",
      },
      maxBodyLength: Infinity,
    }
  );

  return data.IpfsHash;
}

/**
 * Build a gateway URL for a given CID (read-only).
 */
export function getIpfsGatewayUrl(cid: string): string {
  const gateway = process.env.NEXT_PUBLIC_IPFS_GATEWAY ?? "https://gateway.pinata.cloud/ipfs";
  return `${gateway.replace(/\/$/, "")}/${cid}`;
}
