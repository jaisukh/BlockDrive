# BlockDrive

Decentralized file storage platform — like Google Drive, but using **IPFS** for storage and **MetaMask** (RainbowKit) for authentication. Files are encrypted in the browser before upload.

## Tech Stack

- **Next.js 14** (App Router) · **TypeScript** · **TailwindCSS**
- **RainbowKit** + **Wagmi** — wallet connection (MetaMask, etc.)
- **IPFS** via **Pinata** — file storage
- **Firebase Firestore** — file metadata (name, CID, size, timestamp)
- **crypto-js** — client-side encryption

## Features

- Connect wallet (RainbowKit / MetaMask)
- Upload files → encrypted in browser → pinned to IPFS → metadata saved to Firestore
- Dashboard: view your files, download (fetch from IPFS + decrypt in browser)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy the example env and add your keys:

```bash
cp .env.example .env.local
```

Edit `.env.local` and set:

| Source | Variables |
|--------|-----------|
| [Firebase Console](https://console.firebase.google.com/) | `NEXT_PUBLIC_FIREBASE_*` (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId) |
| [Pinata](https://www.pinata.cloud/) | `NEXT_PUBLIC_PINATA_JWT` |
| [WalletConnect Cloud](https://cloud.walletconnect.com/) | `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` |

Enable **Firestore** in your Firebase project (the app creates the `files` collection automatically).

### 3. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → connect wallet → **Go to Dashboard** → upload and download files.

## Project Structure

```
app/           — pages (home, dashboard)
components/    — WalletConnect, UploadFile, FileTable
lib/           — ipfs, encryption, firebase
services/      — fileService (upload, download, fetch metadata)
types/         — FileMetadata, etc.
```

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — run production server
