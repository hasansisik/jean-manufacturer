"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/admin/ui/dialog";
import { Input } from "@/components/admin/ui/input";
import { ScrollArea } from "@/components/admin/ui/scroll-area";

export type RankRow = {
  key: string;
  label: ReactNode;
  /** Plain text used by the search box. */
  text: string;
  sub?: ReactNode;
  value: number;
  /** Extra figure on the right (e.g. total views next to unique visitors). */
  secondary?: ReactNode;
  prefix?: ReactNode;
  onClick?: () => void;
};

const nf = new Intl.NumberFormat("tr-TR");

function Rows({ rows, max, total }: { rows: RankRow[]; max: number; total: number }) {
  return (
    <ul className="grid grid-cols-1 gap-1">
      {rows.map((row) => {
        const content = (
          <>
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 rounded-md bg-primary/[0.07]"
              style={{ width: `${max ? Math.max((row.value / max) * 100, 2) : 0}%` }}
            />
            <span className="relative flex min-w-0 flex-1 items-center gap-2">
              {row.prefix}
              <span className="min-w-0">
                <span className="block truncate">{row.label}</span>
                {row.sub && <span className="block truncate text-xs text-muted-foreground">{row.sub}</span>}
              </span>
            </span>
            <span className="relative flex shrink-0 items-baseline gap-2 tabular-nums">
              {row.secondary && <span className="text-xs text-muted-foreground">{row.secondary}</span>}
              <span className="font-medium">{nf.format(row.value)}</span>
              {total > 0 && <span className="w-10 text-right text-xs text-muted-foreground">%{Math.round((row.value / total) * 100)}</span>}
            </span>
          </>
        );
        const cls = "relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-md px-2.5 py-1.5 text-left text-sm";
        return (
          <li key={row.key} className="min-w-0">
            {row.onClick ? (
              <button type="button" onClick={row.onClick} className={`${cls} hover:bg-muted`}>
                {content}
              </button>
            ) : (
              <div className={cls}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Ranked list with proportional bars. Shows the top rows; "Tümünü gör" opens
 * every row in a searchable dialog.
 */
export default function RankList({
  rows,
  limit = 8,
  title,
  empty = "Bu dönemde veri yok.",
  totalOverride,
}: {
  rows: RankRow[];
  limit?: number;
  title: string;
  empty?: string;
  /** Base for the % column; defaults to the sum of rows. */
  totalOverride?: number;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const max = rows.reduce((m, r) => Math.max(m, r.value), 0);
  const total = totalOverride ?? rows.reduce((s, r) => s + r.value, 0);
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    return q ? rows.filter((r) => r.text.toLocaleLowerCase("tr").includes(q)) : rows;
  }, [rows, query]);

  if (!rows.length) return <p className="py-10 text-center text-sm text-muted-foreground">{empty}</p>;

  return (
    <>
      <Rows rows={rows.slice(0, limit)} max={max} total={total} />
      {rows.length > limit && (
        <Button variant="ghost" size="sm" className="mt-2 w-full text-muted-foreground" onClick={() => setOpen(true)}>
          Tümünü gör ({nf.format(rows.length)})
        </Button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{nf.format(rows.length)} satır</DialogDescription>
          </DialogHeader>
          <div className="relative">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ara…" className="pl-8" />
          </div>
          <ScrollArea className="h-[60vh] pr-3">
            <Rows rows={filtered} max={max} total={total} />
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
