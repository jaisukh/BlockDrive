"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import type { FileMetadata } from "@/types/file";
import { uploadFile } from "@/services/fileService";

interface UploadFileProps {
  walletAddress: string;
  onUploadComplete?: (metadata: FileMetadata) => void;
}

export default function UploadFile({ walletAddress, onUploadComplete }: UploadFileProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;
      setError(null);
      setUploading(true);
      try {
        for (const file of acceptedFiles) {
          const metadata = await uploadFile(file, walletAddress);
          onUploadComplete?.(metadata);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setUploading(false);
      }
    },
    [walletAddress, onUploadComplete]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled: uploading,
    multiple: true,
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
          ${isDragActive ? "border-blue-500 bg-blue-500/10" : "border-gray-600 hover:border-gray-500"}
          ${uploading ? "opacity-60 pointer-events-none" : ""}
        `}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <p className="text-gray-400">Uploading & encrypting...</p>
        ) : (
          <p className="text-gray-400">
            {isDragActive ? "Drop files here" : "Drag & drop files here, or click to select"}
          </p>
        )}
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
