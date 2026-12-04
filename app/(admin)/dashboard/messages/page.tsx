import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { adminFetch, MESSAGE_STATUSES, type ContactMessage } from "@/lib/admin";
import PageHeader from "@/components/admin/PageHeader";
import { formatDate, messageStatusVariant } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

export const metadata: Metadata = { title: "Teklif talepleri" };

type ListResponse = { messages: ContactMessage[]; total: number; currentPage: number; totalPages: number };

export default async function MessagesPage({ searchParams }: PageProps<"/dashboard/messages">) {
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "";
  const search = typeof sp.search === "string" ? sp.search : "";
  const page = Math.max(Number(sp.page) || 1, 1);

  const q = new URLSearchParams({ page: String(page), limit: "20", ...(status ? { status } : {}), ...(search ? { search } : {}) });
  const data = await adminFetch<ListResponse>(`/contact-messages?${q}`);

  const link = (overrides: Record<string, string | number>) => {
    const p = new URLSearchParams({ ...(status ? { status } : {}), ...(search ? { search } : {}) });
    for (const [k, v] of Object.entries(overrides)) {
      if (v === "" || v === 1) p.delete(k);
      else p.set(k, String(v));
    }
    const s = p.toString();
    return `/dashboard/messages${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Teklif talepleri" }]}
        title="Teklif talepleri"
        description="Sitedeki iletişim formundan gelen talepler. Spam olarak işaretlenenler varsayılan listede gizlenir."
      />

      <div className="grid gap-4 p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex w-fit flex-wrap rounded-lg bg-muted p-1">
            {["", ...MESSAGE_STATUSES].map((s) => (
              <Link
                key={s || "all"}
                href={link({ status: s, page: 1 })}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  status === s ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s || "Tümü"}
              </Link>
            ))}
          </div>
          <form className="relative w-full lg:w-72">
            {status && <input type="hidden" name="status" value={status} />}
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input name="search" defaultValue={search} placeholder="Ad, e-posta, firma ara…" className="pl-8" />
          </form>
        </div>

        <Card className="py-0">
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Gönderen</TableHead>
                  <TableHead className="hidden md:table-cell">Ürün / adet</TableHead>
                  <TableHead className="hidden lg:table-cell">Ülke</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead className="pr-4 text-right">Tarih</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.messages.map((m) => (
                  <TableRow key={m._id} className={m.status === "Yeni" ? "font-medium" : undefined}>
                    <TableCell className="pl-4">
                      <Link href={`/dashboard/messages/${m._id}`} className="hover:underline">
                        {m.name}
                      </Link>
                      <div className="text-xs font-normal text-muted-foreground">
                        {m.company ? `${m.company} · ` : ""}
                        {m.email}
                      </div>
                    </TableCell>
                    <TableCell className="hidden font-normal md:table-cell">
                      {m.product || "—"}
                      {m.quantity && <div className="text-xs text-muted-foreground">{m.quantity}</div>}
                    </TableCell>
                    <TableCell className="hidden font-normal lg:table-cell">{m.country || "—"}</TableCell>
                    <TableCell>
                      <Badge variant={messageStatusVariant[m.status]}>{m.status}</Badge>
                    </TableCell>
                    <TableCell className="pr-4 text-right font-normal text-muted-foreground">
                      {formatDate(m.createdAt, true)}
                    </TableCell>
                  </TableRow>
                ))}
                {data.messages.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-16 text-center text-muted-foreground">
                      Talep bulunamadı.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Toplam {data.total} talep</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" asChild={page > 1} disabled={page <= 1} aria-label="Önceki sayfa">
              {page > 1 ? (
                <Link href={link({ page: page - 1 })}>
                  <ChevronLeft />
                </Link>
              ) : (
                <ChevronLeft />
              )}
            </Button>
            <span className="tabular-nums">
              {page} / {data.totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              asChild={page < data.totalPages}
              disabled={page >= data.totalPages}
              aria-label="Sonraki sayfa"
            >
              {page < data.totalPages ? (
                <Link href={link({ page: page + 1 })}>
                  <ChevronRight />
                </Link>
              ) : (
                <ChevronRight />
              )}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
