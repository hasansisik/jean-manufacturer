"use client";

import Link from "next/link";
import { useEffect, useMemo, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { MESSAGE_STATUSES, type MessageStatus } from "@/lib/admin-types";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  fetchMessages,
  messagesActions,
  messagesSelectors,
  selectMessagesState,
} from "@/lib/store/slices/messagesSlice";
import PageHeader from "@/components/admin/PageHeader";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { formatDate, messageStatusVariant } from "@/components/admin/format";
import { Badge } from "@/components/admin/ui/badge";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

/** `initialStatus` comes from the URL (?status=…) so overview cards can deep-link a filter. */
export default function MessagesView({ initialStatus }: { initialStatus: MessageStatus | "" }) {
  const dispatch = useAppDispatch();
  const state = useAppSelector(selectMessagesState);
  const messages = useMemo(() => messagesSelectors.selectAll(state), [state]);
  const { filters, status, error, total, totalPages } = state;

  useEffect(() => {
    dispatch(messagesActions.filtersChanged({ status: initialStatus }));
  }, [dispatch, initialStatus]);

  // Reload when filters change or the list was invalidated (the thunk skips loaded filters)
  useEffect(() => {
    dispatch(fetchMessages());
  }, [dispatch, filters, state.loadedFor]);

  const onSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(messagesActions.filtersChanged({ search: String(new FormData(e.currentTarget).get("search") ?? "") }));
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
            {(["", ...MESSAGE_STATUSES] as const).map((s) => (
              <button
                key={s || "all"}
                type="button"
                onClick={() => dispatch(messagesActions.filtersChanged({ status: s }))}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  filters.status === s ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s || "Tümü"}
              </button>
            ))}
          </div>
          <form onSubmit={onSearch} className="relative w-full lg:w-72">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input name="search" defaultValue={filters.search} placeholder="Ad, e-posta, firma ara…" className="pl-8" />
          </form>
        </div>

        {status === "failed" ? (
          <ErrorBlock message={error ?? "Talepler alınamadı."} onRetry={() => dispatch(fetchMessages())} />
        ) : status !== "succeeded" && messages.length === 0 ? (
          <LoadingBlock />
        ) : (
          <Card className={`py-0 transition-opacity ${status === "loading" ? "opacity-60" : ""}`}>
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
                  {messages.map((m) => (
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
                  {messages.length === 0 && (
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
        )}

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Toplam {total} talep</span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              disabled={filters.page <= 1}
              onClick={() => dispatch(messagesActions.filtersChanged({ page: filters.page - 1 }))}
              aria-label="Önceki sayfa"
            >
              <ChevronLeft />
            </Button>
            <span className="tabular-nums">
              {filters.page} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              disabled={filters.page >= totalPages}
              onClick={() => dispatch(messagesActions.filtersChanged({ page: filters.page + 1 }))}
              aria-label="Sonraki sayfa"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
