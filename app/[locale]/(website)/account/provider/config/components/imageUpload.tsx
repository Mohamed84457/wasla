
/* Image Upload Component */

import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

interface ImageUploadProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  file: File | null;
  onChange: (file: File | undefined) => void;
  disabled?: boolean;
}

export default function ImageUpload({
  title,
  description,
  icon,
  file,
  onChange,
  disabled,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <label
      className={`block ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
    >
      <div className="mb-2">
        <h3 className="text-sm font-semibold text-primary-text">{title}</h3>
        <p className="text-xs text-secondary-text mt-1">{description}</p>
      </div>

      <div className="relative flex h-44 flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-border bg-background transition hover:border-primary-color">
        {preview ? (
          <img
            src={preview}
            alt={title}
            className="h-full w-full object-contain p-2"
          />
        ) : (
          <>
            <div className="text-primary-color">{icon}</div>
            <span className="mt-3 text-xs font-medium text-secondary-text">
              Click to upload
            </span>
          </>
        )}
      </div>

      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        disabled={disabled}
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0])}
      />

      {file && (
        <div className="mt-2 flex items-center gap-2 text-xs text-green-600">
          <CheckCircle2 size={14} />
          Image selected
        </div>
      )}
    </label>
  );
}
