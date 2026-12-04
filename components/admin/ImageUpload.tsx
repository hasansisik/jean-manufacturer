"use client";

import Image from "next/image";
import { useRef, useTransition } from "react";
import { toast } from "sonner";
import { ImageUp, Loader2, X } from "lucide-react";
import { uploadImage } from "@/app/(admin)/actions";
import { Button } from "@/components/admin/ui/button";

type Value = { url: string; publicId?: string } | null;

const MAX_BYTES = 8 * 1024 * 1024;

/** Uploads an image to Cloudinary (via a Server Action) and shows a preview. */
export default function ImageUpload({ value, onChange }: { value: Value; onChange: (value: Value) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [pending, startTransition] = useTransition();

  const onFile = (file?: File) => {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      toast.error("Görsel en fazla 8 MB olabilir.");
      return;
    }
    const form = new FormData();
    form.append("image", file);
    startTransition(async () => {
      const res = await uploadImage(form);
      if (res.ok && res.data) {
        onChange(res.data);
        toast.success("Görsel yüklendi.");
      } else if (!res.ok) toast.error(res.error);
    });
  };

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
              onClick={() => onChange(null)}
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
        {pending && (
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
          onFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <Button type="button" variant="outline" size="sm" disabled={pending} onClick={() => input.current?.click()}>
        <ImageUp />
        {value?.url ? "Görseli değiştir" : "Görsel yükle"}
      </Button>
      <p className="text-xs text-muted-foreground">JPG, PNG, WEBP · en fazla 8 MB · Cloudinary&apos;ye yüklenir.</p>
    </div>
  );
}
