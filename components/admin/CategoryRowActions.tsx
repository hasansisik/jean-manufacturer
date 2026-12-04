"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { deleteCategory } from "@/app/(admin)/actions";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Button } from "@/components/admin/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/admin/ui/dropdown-menu";

export default function CategoryRowActions({ id, name, postCount }: { id: string; name: string; postCount: number }) {
  const [pending, startTransition] = useTransition();
  const [confirm, setConfirm] = useState(false);

  const remove = () =>
    startTransition(async () => {
      const res = await deleteCategory(id);
      if (res.ok) {
        toast.success(res.message);
        setConfirm(false);
      } else toast.error(res.error);
    });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" disabled={pending} aria-label="İşlemler">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem asChild>
            <Link href={`/dashboard/categories/${id}`}>
              <Pencil />
              Düzenle
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() =>
              postCount > 0
                ? toast.error(`Bu kategoride ${postCount} yazı var. Önce yazıları başka kategoriye taşıyın.`)
                : setConfirm(true)
            }
          >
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
        title="Kategori silinsin mi?"
        description={`"${name}" kategorisi tüm dillerdeki adlarıyla birlikte silinecek.`}
      />
    </>
  );
}
