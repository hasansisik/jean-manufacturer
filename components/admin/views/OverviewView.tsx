"use client";

import Link from "next/link";
import { useEffect } from "react";
import { FilePen, FileText, Inbox, Plus, TrendingUp } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { fetchStats, selectStats } from "@/lib/store/slices/statsSlice";
import PageHeader from "@/components/admin/PageHeader";
import AnalyticsSummary from "@/components/admin/analytics/AnalyticsSummary";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { formatDate, messageStatusVariant } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

export default function OverviewView() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector(selectStats);

  // Refresh when the overview opens (guarded against parallel requests)
  useEffect(() => {
    dispatch(fetchStats());
  }, [dispatch]);

  const header = (
    <PageHeader
      crumbs={[{ label: "Genel bakış" }]}
      title="Genel bakış"
      description="Site analitiği, blog ve teklif taleplerinin özeti."
      actions={
        <Button asChild>
          <Link href="/dashboard/blogs/new">
            <Plus />
            Yeni yazı
          </Link>
        </Button>
      }
    />
  );

  if (!data) {
    return (
      <>
        {header}
        <div className="p-6">
          {status === "failed" ? (
            <ErrorBlock message={error ?? "Veriler alınamadı."} onRetry={() => dispatch(fetchStats())} />
          ) : (
            <LoadingBlock />
          )}
        </div>
      </>
    );
  }

  const { stats, recentMessages, recentBlogs } = data;
  const cards = [
    { label: "Yayındaki yazılar", value: stats.blogs.published, icon: FileText, href: "/dashboard/blogs?status=published" },
    { label: "Taslaklar", value: stats.blogs.drafts, icon: FilePen, href: "/dashboard/blogs?status=draft" },
    { label: "Yeni talepler", value: stats.messages.new, icon: Inbox, href: "/dashboard/messages?status=Yeni" },
    { label: "Son 30 gün talep", value: stats.messages.last30Days, icon: TrendingUp, href: "/dashboard/messages" },
  ];

  return (
    <>
      {header}
      <div className="grid gap-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c) => (
            <Link key={c.label} href={c.href} className="rounded-xl transition-shadow hover:shadow-md">
              <Card className="h-full">
                <CardHeader>
                  <CardDescription>{c.label}</CardDescription>
                  <CardTitle className="text-3xl tabular-nums">{c.value}</CardTitle>
                  <CardAction>
                    <c.icon className="size-4 text-muted-foreground" />
                  </CardAction>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>

        <AnalyticsSummary />

        <div className="grid gap-6 xl:grid-cols-5">
          <Card className="xl:col-span-3">
            <CardHeader>
              <CardTitle>Son teklif talepleri</CardTitle>
              <CardDescription>Toplam {stats.messages.total} talep</CardDescription>
              <CardAction>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/messages">Tümü</Link>
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              {recentMessages.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">Henüz talep yok.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Gönderen</TableHead>
                      <TableHead className="hidden md:table-cell">Ürün</TableHead>
                      <TableHead>Durum</TableHead>
                      <TableHead className="text-right">Tarih</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentMessages.map((m) => (
                      <TableRow key={m._id}>
                        <TableCell>
                          <Link href={`/dashboard/messages/${m._id}`} className="font-medium hover:underline">
                            {m.name}
                          </Link>
                          <div className="text-xs text-muted-foreground">{m.company || m.email}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{m.product || "—"}</TableCell>
                        <TableCell>
                          <Badge variant={messageStatusVariant[m.status]}>{m.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">{formatDate(m.createdAt)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Son düzenlenen yazılar</CardTitle>
              <CardDescription>Toplam {stats.blogs.total} yazı</CardDescription>
              <CardAction>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/blogs">Tümü</Link>
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <ul className="divide-y">
                {recentBlogs.map((b) => (
                  <li key={b.id} className="flex items-center justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <Link href={`/dashboard/blogs/${b.id}`} className="block truncate font-medium hover:underline">
                        {b.title}
                      </Link>
                      <span className="text-xs text-muted-foreground">{formatDate(b.updatedAt)}</span>
                    </div>
                    <Badge variant={b.isPublished ? "default" : "secondary"}>
                      {b.isPublished ? "Yayında" : "Taslak"}
                    </Badge>
                  </li>
                ))}
                {recentBlogs.length === 0 && (
                  <li className="py-8 text-center text-sm text-muted-foreground">Henüz yazı yok.</li>
                )}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
