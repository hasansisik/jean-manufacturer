import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/admin/ui/button";

export default function Pagination({ page, limit, total, onPage }: { page: number; limit: number; total: number; onPage: (page: number) => void }) {
  const pages = Math.max(Math.ceil(total / limit), 1);
  return (
    <div className="flex items-center justify-between gap-3 pt-3 text-sm text-muted-foreground">
      <span>
        {total ? `${(page - 1) * limit + 1}–${Math.min(page * limit, total)}` : 0} / {total.toLocaleString("tr-TR")}
      </span>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="icon-sm" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Önceki sayfa">
          <ChevronLeft />
        </Button>
        <span className="px-2 tabular-nums">
          {page} / {pages}
        </span>
        <Button variant="outline" size="icon-sm" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="Sonraki sayfa">
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
