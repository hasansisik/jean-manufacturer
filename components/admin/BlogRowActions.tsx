"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, ExternalLink, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { deleteBlog, selectBlogsState, setBlogPublished } from "@/lib/store/slices/blogsSlice";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Button } from "@/components/admin/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/admin/ui/dropdown-menu";

export default function BlogRowActions({
  id,
  slug,
  title,
  isPublished,
}: {
  id: string;
  slug: string;
  title: string;
  isPublished: boolean;
}) {
  const dispatch = useAppDispatch();
  const pending = useAppSelector((s) => selectBlogsState(s).pendingIds.includes(id));
  const [confirm, setConfirm] = useState(false);

  const togglePublish = async () => {
    const result = await dispatch(setBlogPublished({ id, isPublished: !isPublished }));
    if (setBlogPublished.fulfilled.match(result)) toast.success(result.payload.message);
    else if (result.payload) toast.error(result.payload);
  };

  const remove = async () => {
    const result = await dispatch(deleteBlog(id));
    if (deleteBlog.fulfilled.match(result)) {
      toast.success(result.payload.message);
      setConfirm(false);
    } else if (result.payload) toast.error(result.payload);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" disabled={pending} aria-label="İşlemler">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem asChild>
            <Link href={`/dashboard/blogs/${id}`}>
              <Pencil />
              Düzenle
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={togglePublish}>
            {isPublished ? <EyeOff /> : <Eye />}
            {isPublished ? "Taslağa al" : "Yayınla"}
          </DropdownMenuItem>
          {isPublished && (
            <DropdownMenuItem asChild>
              <a href={`/tr/blog/${slug}`} target="_blank" rel="noopener noreferrer">
                <ExternalLink />
                Sitede görüntüle
              </a>
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setConfirm(true)}>
            <Trash2 />
            Sil
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDelete
        open={confirm}
        onOpenChange={setConfirm}
        pending={pending}
        onConfirm={remove}
        title="Yazı silinsin mi?"
        description={`"${title}" tüm dillerdeki içeriği ve kapak görseliyle birlikte kalıcı olarak silinecek.`}
      />
    </>
  );
}
