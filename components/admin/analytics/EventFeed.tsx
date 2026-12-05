"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { analyticsActions, fetchEvents, selectEventFilters, selectEvents, selectRange } from "@/lib/store/slices/analyticsSlice";
import { CONVERSION_LABELS, flagOf, rangeKey, type EventKind } from "@/lib/analytics-types";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import Pagination from "@/components/admin/analytics/Pagination";
import { dateTime } from "@/components/admin/analytics/time";
import { useDebounced } from "@/components/admin/analytics/useDebounced";
import { Badge } from "@/components/admin/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/admin/ui/tabs";

/** Chronological log of page views, clicks and conversions. */
export default function EventFeed() {
  const dispatch = useAppDispatch();
  const range = useAppSelector(selectRange);
  const filters = useAppSelector(selectEventFilters);
  const { data, status, error } = useAppSelector(selectEvents);
  const [search, setSearch] = useState(filters.search);
  const debounced = useDebounced(search);

  useEffect(() => {
    if (debounced !== filters.search) dispatch(analyticsActions.eventFiltersChanged({ search: debounced }));
  }, [debounced, filters.search, dispatch]);

  const key = `${rangeKey(range)}|${JSON.stringify(filters)}`;
  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch, key]);

  return (
    <Card>
      <CardHeader className="gap-3">
        <div>
          <CardTitle>Etkinlik akışı</CardTitle>
          <CardDescription>Kim, ne zaman, hangi sayfada, neye tıkladı</CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tabs value={filters.kind || "all"} onValueChange={(v) => dispatch(analyticsActions.eventFiltersChanged({ kind: (v === "all" ? "" : v) as EventKind }))}>
            <TabsList>
              <TabsTrigger value="all">Tümü</TabsTrigger>
              <TabsTrigger value="page">Sayfa</TabsTrigger>
              <TabsTrigger value="action">Tıklama</TabsTrigger>
              <TabsTrigger value="conversion">Dönüşüm</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative min-w-52 flex-1">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Sayfa, buton, şehir…" className="pl-8" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {status === "failed" ? (
          <ErrorBlock message={error ?? "Etkinlikler alınamadı."} onRetry={() => dispatch(fetchEvents({ force: true }))} />
        ) : !data ? (
          <LoadingBlock rows={6} />
        ) : (
          <div className={status === "loading" ? "opacity-60 transition-opacity" : ""}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Olay</TableHead>
                  <TableHead className="hidden md:table-cell">Sayfa</TableHead>
                  <TableHead className="hidden sm:table-cell">Kişi</TableHead>
                  <TableHead className="text-right">Zaman</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.events.map((e) => (
                  <TableRow key={e._id} className="cursor-pointer" onClick={() => dispatch(analyticsActions.visitorOpened(e.visitorId))}>
                    <TableCell className="max-w-80">
                      <div className="flex items-center gap-2">
                        <Badge variant={e.eventType === "conversion" ? "default" : e.eventType === "click" ? "secondary" : "outline"} className="shrink-0">
                          {e.eventType === "conversion" ? "Dönüşüm" : e.eventType === "click" ? "Tıklama" : "Sayfa"}
                        </Badge>
                        <span className="truncate">
                          {e.eventType === "conversion"
                            ? `${CONVERSION_LABELS[e.elementId ?? ""] ?? e.elementId}${e.buttonText ? ` · ${e.buttonText}` : ""}`
                            : e.eventType === "click"
                              ? e.buttonText || e.eventName
                              : e.page || e.pageUrl}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden max-w-64 truncate text-muted-foreground md:table-cell">{e.pageUrl}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="mr-1.5" aria-hidden>
                        {flagOf(e.visitor?.countryCode)}
                      </span>
                      {[e.city, e.country].filter(Boolean).join(", ") || "—"}
                    </TableCell>
                    <TableCell className="text-right text-xs whitespace-nowrap text-muted-foreground">{dateTime(e.createdAt)}</TableCell>
                  </TableRow>
                ))}
                {data.events.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="py-12 text-center text-muted-foreground">
                      Bu dönemde olay yok.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <Pagination page={data.page} limit={data.limit} total={data.total} onPage={(page) => dispatch(analyticsActions.eventFiltersChanged({ page }))} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
