"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { UploadCloud, X } from "lucide-react";

export function ImageUploader({
  onFileSelect,
}: {
  onFileSelect?: (file: File) => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    onFileSelect?.(file);
  }

  return (
    <div>
      {preview ? (
        <div className="relative overflow-hidden rounded-2xl border border-white/10">
          <Image
            src={preview}
            alt="Aperçu radiographie"
            width={600}
            height={300}
            className="h-56 w-full object-cover"
          />
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-ink/80 text-paper backdrop-blur transition-colors hover:bg-critical/80"
            aria-label="Retirer l'image"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={cn(
            "flex h-56 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed transition-colors",
            dragging
              ? "border-clinical-blue/60 bg-clinical-blue/[0.05]"
              : "border-white/15 hover:border-white/30",
          )}
        >
          <UploadCloud className="size-7 text-steel-dim" />
          <div className="text-center">
            <p className="text-sm text-paper">
              Glisse une radiographie ici ou clique pour parcourir
            </p>
            <p className="mt-1 text-xs text-steel-dim">
              JPG, PNG — 10 Mo maximum
            </p>
          </div>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
