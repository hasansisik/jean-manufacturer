"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { analyticsActions, fetchActors, selectActors, selectActorsQuery } from "@/lib/store/slices/analyticsSlice";
import { flagOf, SOURCE_CATEGORY_LABELS } from "@/lib/analytics-types";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { dateTime } from "@/components/admin/analytics/time";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/admin/ui/dialog";
import { ScrollArea } from "@/components/admin/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

/** Who reached a page, clicked a button or converted — one row per person. */
export default function ActorsDialog() {
  const dispatch = useAppDispatch();
  const query = useAppSelector(selectActorsQuery);
  const { data, status, error } = useAppSelector(selectActors);

  useEffect(() => {
    if (query) dispatch(fetchActors());
  }, [dispatch, query]);

  return (
    <Dialog open={!!query} onOpenChange={(open) => !open && dispatch(analyticsActions.actorsClosed())}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="truncate pr-6">{query?.title}</DialogTitle>
          <DialogDescription>
            {data ? `${data.totalPeople.toLocaleString("tr-TR")} kişi · ${data.totalEvents.toLocaleString("tr-TR")} kez` : "Seçili dönemde kimler"}
          </DialogDescription>
        </DialogHeader>
        {status === "failed" ? (
          <ErrorBlock message={error ?? "Alınamadı."} onRetry={() => dispatch(fetchActors())} />
        ) : status !== "succeeded" || !data ? (
          <LoadingBlock rows={5} />
        ) : (
          <ScrollArea className="h-[60vh] pr-3">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kişi</TableHead>
                  <TableHead className="hidden sm:table-cell">Kaynak</TableHead>
                  <TableHead className="text-right">Kez</TableHead>
                  <TableHead className="text-right">Son</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.actors.map((a) => (
                  <TableRow
                    key={a.visitorId}
                    className="cursor-pointer"
                    onClick={() => {
                      dispatch(analyticsActions.actorsClosed());
                      dispatch(analyticsActions.visitorOpened(a.visitorId));
                    }}
                  >
                    <TableCell>
                      <span className="mr-2" aria-hidden>
                        {flagOf(a.visitor?.countryCode)}
                      </span>
                      {[a.visitor?.city, a.visitor?.country].filter(Boolean).join(", ") || "Konum yok"}
                      <div className="text-xs text-muted-foreground">
                        {a.visitor?.browser} · {a.visitor?.os}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {a.visitor?.trafficSource?.label || SOURCE_CATEGORY_LABELS[a.visitor?.trafficSource?.category ?? "direct"]}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{a.count}</TableCell>
                    <TableCell className="text-right text-xs whitespace-nowrap text-muted-foreground">{dateTime(a.lastAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
