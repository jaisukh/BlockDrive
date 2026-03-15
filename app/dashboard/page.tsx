"use client";

import { useEffect, useState, useCallback } from "react";
import { useAccount } from "wagmi";
import Link from "next/link";
import WalletConnect from "@/components/WalletConnect";
import UploadFile from "@/components/UploadFile";
import FileTable from "@/components/FileTable";
import type { FileMetadata } from "@/types/file";
import { fetchUserFiles } from "@/services/fileService";

export default function DashboardPage() {
  const { address, isConnected } = useAccount();
  const [files, setFiles] = useState<FileMetadata[]>([]);
  const [loading, setLoading] = useState(false);

  const loadFiles = useCallback(async () => {
    if (!address) return;
    setLoading(true);
    try {
      const list = await fetchUserFiles(address);
      setFiles(list);
    } catch {
      setFiles([]);
    } finally {
      setLoading(false);
    }
  }, [address]);

  useEffect(() => {
    if (address) loadFiles();
    else setFiles([]);
  }, [address, loadFiles]);

  const handleUploadComplete = useCallback(() => {
    if (address) loadFiles();
  }, [address, loadFiles]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-gray-800 bg-gray-900/50">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-semibold text-foreground hover:opacity-90">
            BlockDrive
          </Link>
          <WalletConnect />
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-8">
        {!isConnected ? (
          <div className="rounded-xl border border-gray-700 bg-gray-800/50 p-8 text-center">
            <p className="mb-4 text-gray-400">Connect your wallet to access the dashboard.</p>
            <WalletConnect />
          </div>
        ) : (
          <>
            <h1 className="mb-2 text-2xl font-semibold">Dashboard</h1>
            <p className="mb-6 text-gray-400">Upload files to IPFS. They are encrypted in your browser before upload.</p>

            <section className="mb-8">
              <h2 className="mb-3 text-lg font-medium text-gray-300">Upload</h2>
              <UploadFile walletAddress={address!} onUploadComplete={handleUploadComplete} />
            </section>

            <section>
              <h2 className="mb-3 text-lg font-medium text-gray-300">Your files</h2>
              {loading ? (
                <div className="rounded-xl border border-gray-700 bg-gray-800/50 p-8 text-center text-gray-400">
                  Loading...
                </div>
              ) : (
                <FileTable files={files} walletAddress={address!} emptyMessage="Upload a file to see it here." />
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
