import Link from "next/link";
import WalletConnect from "@/components/WalletConnect";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <h1 className="text-5xl font-bold">BlockDrive</h1>
      <p className="text-center text-gray-400">Decentralized file storage using IPFS</p>
      <WalletConnect />
      <Link
        href="/dashboard"
        className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-foreground hover:bg-gray-700"
      >
        Go to Dashboard
      </Link>
    </main>
  );
}
