
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X, Upload, ImagePlus } from "lucide-react";

interface ImageDialogProps {
  open: boolean;
  onClose: () => void;
  onSelect: (file: File) => void;
}

export default function ImageDialog({
  open,
  onClose,
  onSelect,
}: ImageDialogProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleClose = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setFile(null);
    onClose();
  };

  const handleSubmit = () => {
    if (!file) return;

    onSelect(file);
    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      onClick={handleClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm h-screen" />

      {/* Dialog */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Change Profile Image
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Choose a new profile picture.
            </p>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Preview */}
        <div
          onClick={() => inputRef.current?.click()}
          className="relative flex flex-col items-center justify-center h-56 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 cursor-pointer hover:border-[#0784cc] transition"
        >
          {preview ? (
            <Image
              src={preview}
              alt="Profile preview"
              fill
              unoptimized
              className="object-contain rounded-xl p-2"
            />
          ) : (
            <>
              <ImagePlus size={40} className="text-[#0784cc] mb-3" />
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Click to select an image
              </p>
              <p className="text-xs text-gray-400 mt-2">
                PNG, JPG or WEBP
              </p>
            </>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleChange}
          className="hidden"
        />

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleClose}
            className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={!file}
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-[#0784cc] py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Upload size={16} />
            Upload Image
          </button>
        </div>
      </div>
    </div>
  );
}
