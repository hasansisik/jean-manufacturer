"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { analyticsActions, fetchVisitors, selectRange, selectVisitorFilters, selectVisitors } from "@/lib/store/slices/analyticsSlice";
import { DEVICE_LABELS, flagOf, rangeKey, SOURCE_CATEGORY_LABELS, type SourceCategory } from "@/lib/analytics-types";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import Pagination from "@/components/admin/analytics/Pagination";
import { timeAgo } from "@/components/admin/analytics/time";
import { useDebounced } from "@/components/admin/analytics/useDebounced";
import { Badge } from "@/components/admin/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/admin/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/admin/ui/tabs";

const stripLocale = (path?: string) => (path ?? "/").replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";

/** Every visitor of the period: location, source, pages, visits. Bots in their own tab. */
export default function VisitorsTable() {
  const dispatch = useAppDispatch();
  const range = useAppSelector(selectRange);
  const filters = useAppSelector(selectVisitorFilters);
  const { data, status, error } = useAppSelector(selectVisitors);
  const [search, setSearch] = useState(filters.search);
  const debounced = useDebounced(search);

  useEffect(() => {
    if (debounced !== filters.search) dispatch(analyticsActions.visitorFiltersChanged({ search: debounced }));
  }, [debounced, filters.search, dispatch]);

  // Loads when the period or a filter changes; the thunk skips repeated keys
  const key = `${rangeKey(range)}|${JSON.stringify(filters)}`;
  useEffect(() => {
    dispatch(fetchVisitors());
  }, [dispatch, key]);

  const bots = filters.type === "bot";

  return (
    <Card>
      <CardHeader className="gap-3">
        <div>
          <CardTitle>Ziyaretçiler</CardTitle>
          <CardDescription>Satıra tıklayınca kişinin gezdiği sayfalar ve tıklamaları açılır</CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tabs value={filters.type} onValueChange={(v) => dispatch(analyticsActions.visitorFiltersChanged({ type: v as "human" | "bot" }))}>
            <TabsList>
              <TabsTrigger value="human">Gerçek kişiler</TabsTrigger>
              <TabsTrigger value="bot">Botlar</TabsTrigger>
            </TabsList>
          </Tabs>
          {!bots && (
            <Select
              value={filters.category || "all"}
              onValueChange={(v) => dispatch(analyticsActions.visitorFiltersChanged({ category: v === "all" ? "" : (v as SourceCategory) }))}
            >
              <SelectTrigger className="w-44" aria-label="Kaynak">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm kaynaklar</SelectItem>
                {Object.entries(SOURCE_CATEGORY_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <div className="relative min-w-52 flex-1">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Şehir, ülke, sayfa, kaynak, IP…" className="pl-8" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {status === "failed" ? (
          <ErrorBlock message={error ?? "Ziyaretçiler alınamadı."} onRetry={() => dispatch(fetchVisitors({ force: true }))} />
        ) : !data ? (
          <LoadingBlock rows={6} />
        ) : (
          <div className={status === "loading" ? "opacity-60 transition-opacity" : ""}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{bots ? "Bot" : "Konum"}</TableHead>
                  <TableHead className="hidden md:table-cell">{bots ? "Tarayıcı kimliği" : "Kaynak"}</TableHead>
                  <TableHead className="hidden lg:table-cell">Giriş → son sayfa</TableHead>
                  <TableHead className="hidden sm:table-cell">Cihaz</TableHead>
                  <TableHead className="text-right">Sayfa</TableHead>
                  <TableHead className="text-right">Son görülme</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.visitors.map((v) => (
                  <TableRow key={v._id} className="cursor-pointer" onClick={() => dispatch(analyticsActions.visitorOpened(v.visitorId))}>
                    <TableCell>
                      {bots ? (
                        <Badge variant="outline">{v.botName}</Badge>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span aria-hidden>{flagOf(v.countryCode)}</span>
                          <div className="min-w-0">
                            <div className="truncate font-medium">{[v.city, v.country].filter(Boolean).join(", ") || "Konum yok"}</div>
                            <div className="text-xs text-muted-foreground">
                              {v.ip || "—"}
                              {(v.visitCount ?? 1) > 1 && ` · ${v.visitCount}. ziyaret`}
                            </div>
                          </div>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="hidden max-w-64 md:table-cell">
                      {bots ? (
                        <span className="line-clamp-2 text-xs text-muted-foreground">{v.userAgent}</span>
                      ) : (
                        <>
                          <div className="truncate">{v.trafficSource?.label || "Doğrudan"}</div>
                          <div className="text-xs text-muted-foreground">{SOURCE_CATEGORY_LABELS[v.trafficSource?.category ?? "direct"]}</div>
                        </>
                      )}
                    </TableCell>
                    <TableCell className="hidden max-w-72 lg:table-cell">
                      <div className="truncate text-sm">
                        {stripLocale(v.firstPage)} → {stripLocale(v.lastPage)}
                      </div>
                      {v.siteLocale && <div className="text-xs text-muted-foreground uppercase">{v.siteLocale}</div>}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div>{DEVICE_LABELS[v.device ?? "desktop"]}</div>
                      <div className="text-xs text-muted-foreground">
                        {v.browser} · {v.os}
                      </div>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{v.pageViewsCount ?? 0}</TableCell>
                    <TableCell className="text-right text-xs whitespace-nowrap text-muted-foreground">{timeAgo(v.lastActiveAt)}</TableCell>
                  </TableRow>
                ))}
                {data.visitors.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
                      Bu dönemde kayıt yok.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <Pagination page={data.page} limit={data.limit} total={data.total} onPage={(page) => dispatch(analyticsActions.visitorFiltersChanged({ page }))} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
