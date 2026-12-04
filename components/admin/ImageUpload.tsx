"use client";

import Image from "next/image";
import { useRef } from "react";
import { ImageUp, Loader2, X } from "lucide-react";
import { Button } from "@/components/admin/ui/button";

type Props = {
  value: { url: string; publicId?: string } | null;
  uploading: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
};

/** Presentational image picker; the upload itself is a Redux thunk (uploadCover). */
export default function ImageUpload({ value, uploading, onSelect, onRemove }: Props) {
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className="grid gap-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
        {value?.url ? (
          <>
            <Image src={value.url} alt="Kapak görseli" fill sizes="360px" className="object-cover" />
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="absolute right-2 top-2 size-7"
              onClick={onRemove}
              aria-label="Görseli kaldır"
            >
              <X />
            </Button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => input.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ImageUp className="size-6" />
            Görsel seçin
          </button>
        )}
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <Loader2 className="size-6 animate-spin" />
          </div>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onSelect(file);
          e.target.value = "";
        }}
      />
      <Button type="button" variant="outline" size="sm" disabled={uploading} onClick={() => input.current?.click()}>
        <ImageUp />
        {value?.url ? "Görseli değiştir" : "Görsel yükle"}
      </Button>
      <p className="text-xs text-muted-foreground">JPG, PNG, WEBP · en fazla 8 MB · Cloudinary&apos;ye yüklenir.</p>
    </div>
  );
}
