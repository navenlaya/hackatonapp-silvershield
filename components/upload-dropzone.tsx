"use client";

import { useCallback, useState } from "react";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";

export function UploadDropzone({
  onFile,
  disabled,
  accept = "image/*",
}: {
  onFile: (file: File) => void;
  disabled?: boolean;
  accept?: string;
}) {
  const [drag, setDrag] = useState(false);

  const handle = useCallback(
    (files: FileList | null) => {
      const f = files?.[0];
      if (f) onFile(f);
    },
    [onFile]
  );

  return (
    <label
      className={cn(
        "flex min-h-[140px] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-primary/30 bg-card px-4 py-6 text-center transition-colors",
        drag && "border-primary bg-primary/5",
        disabled && "pointer-events-none opacity-60"
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        handle(e.dataTransfer.files);
      }}
    >
      <input
        type="file"
        accept={accept}
        className="sr-only"
        disabled={disabled}
        onChange={(e) => handle(e.target.files)}
        aria-label="Upload a screenshot image"
      />
      <Upload className="h-8 w-8 text-primary" aria-hidden />
      <span className="text-lg font-medium">Tap or drop a screenshot here</span>
      <span className="text-sm text-muted-foreground">
        We read the text on the image on your device. Nothing is uploaded to our servers
        for OCR.
      </span>
    </label>
  );
}
