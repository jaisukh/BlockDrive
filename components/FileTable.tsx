"use client";

import { useState } from "react";
import type { FileMetadata } from "@/types/file";
import { downloadFile } from "@/services/fileService";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString();
}

interface FileTableProps {
  files: FileMetadata[];
  walletAddress: string;
  emptyMessage?: string;
}

export default function FileTable({ files, walletAddress, emptyMessage = "No files yet" }: FileTableProps) {
  const [downloadingCid, setDownloadingCid] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async (file: FileMetadata) => {
    setError(null);
    setDownloadingCid(file.cid);
    try {
      await downloadFile(file.cid, file.fileName, walletAddress);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Download failed");
    } finally {
      setDownloadingCid(null);
    }
  };
  if (files.length === 0) {
    return (
      <div className="rounded-xl border border-gray-700 bg-gray-800/50 p-8 text-center text-gray-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-700 bg-gray-800/50">
      {error && (
        <p className="px-4 py-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-700 bg-gray-800 text-gray-400">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Size</th>
              <th className="px-4 py-3 font-medium">Uploaded</th>
              <th className="px-4 py-3 font-medium">CID</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {files.map((file) => (
              <tr key={file.id ?? file.cid} className="border-b border-gray-700/80 hover:bg-gray-700/30">
                <td className="px-4 py-3 text-foreground">{file.fileName}</td>
                <td className="px-4 py-3 text-gray-400">{formatBytes(file.fileSize)}</td>
                <td className="px-4 py-3 text-gray-400">{formatDate(file.uploadTimestamp)}</td>
                <td className="px-4 py-3 font-mono text-xs text-gray-500 truncate max-w-[120px]" title={file.cid}>
                  {file.cid}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDownload(file)}
                    disabled={downloadingCid === file.cid}
                    className="text-blue-400 hover:text-blue-300 underline disabled:opacity-50"
                  >
                    {downloadingCid === file.cid ? "..." : "Download"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
