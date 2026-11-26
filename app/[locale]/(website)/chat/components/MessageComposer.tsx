"use client";

import {
  useState,
  useRef,
  useEffect,
  useMemo,
  type FormEvent,
  type ChangeEvent,
} from "react";
import { Paperclip, Send, X, Loader2 } from "lucide-react";

interface Props {
  onSend: (body: string, images?: File[]) => void;
  onTyping?: () => void;
  isSending?: boolean;
}

export default function MessageComposer({ onSend, onTyping, isSending }: Props) {
  const [message, setMessage] = useState("");
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const previews = useMemo(
    () =>
      selectedImages.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      })),
    [selectedImages],
  );

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
    onTyping?.();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedImages((prev) => [...prev, ...files]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSending) return;

    const value = message.trim();
    if (!value && selectedImages.length === 0) return;

    onSend(value, selectedImages);
    setMessage("");
    setSelectedImages([]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex shrink-0 flex-col border-t border-border bg-card px-3 py-3 sm:px-5 sm:py-3.5"
    >
      {previews.length > 0 && (
        <div className="mb-2.5 flex flex-wrap gap-2">
          {previews.map((item, idx) => (
            <div
              key={`${item.file.name}-${idx}`}
              className="group relative h-16 w-16 overflow-hidden rounded-xl border border-border bg-muted shadow-xs"
            >
              <img
                src={item.url}
                alt={item.file.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                aria-label="Remove attachment"
                className="absolute end-1 top-1 rounded-full bg-foreground/70 p-0.5 text-background transition hover:bg-foreground"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 sm:gap-2.5">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach image"
          disabled={isSending}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-secondary-text transition hover:bg-muted hover:text-primary-color disabled:opacity-50"
        >
          <Paperclip size={20} />
        </button>

        <input
          value={message}
          onChange={handleTextChange}
          placeholder="Type a message..."
          disabled={isSending}
          className="min-w-0 flex-1 rounded-full border border-input bg-muted/60 px-4 py-2.5 text-sm text-primary-text outline-none transition placeholder:text-muted-foreground focus:border-primary-color focus:bg-surface disabled:opacity-75"
        />

        <button
          type="submit"
          disabled={isSending || (!message.trim() && selectedImages.length === 0)}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-color text-primary-foreground shadow-sm shadow-primary-color/25 transition hover:bg-primary-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSending ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}
        </button>
      </div>
    </form>
  );
}
