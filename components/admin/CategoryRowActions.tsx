"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { deleteCategory, selectCategoriesState } from "@/lib/store/slices/categoriesSlice";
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
  const dispatch = useAppDispatch();
  const pending = useAppSelector((s) => selectCategoriesState(s).pendingIds.includes(id));
  const [confirm, setConfirm] = useState(false);

  const remove = async () => {
    const result = await dispatch(deleteCategory(id));
    if (deleteCategory.fulfilled.match(result)) {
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
