"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { analyticsActions, fetchRealtime, selectRealtime } from "@/lib/store/slices/analyticsSlice";
import { CONVERSION_LABELS, flagOf, pageLabel, SOURCE_CATEGORY_LABELS } from "@/lib/analytics-types";
import { Badge } from "@/components/admin/ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { ScrollArea } from "@/components/admin/ui/scroll-area";
import { timeAgo } from "@/components/admin/analytics/time";

const POLL_MS = 30_000;

/** Visitors active in the last 5 minutes and the latest events. Refreshes every 30 s while the tab is visible. */
export default function RealtimeCard() {
  const dispatch = useAppDispatch();
  const { data } = useAppSelector(selectRealtime);

  useEffect(() => {
    const tick = () => {
      if (document.visibilityState === "visible") dispatch(fetchRealtime());
    };
    tick();
    const id = window.setInterval(tick, POLL_MS);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [dispatch]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
          </span>
          Şu an sitede
        </CardTitle>
        <CardDescription>Son 5 dakikada etkin olan gerçek ziyaretçiler · her 30 saniyede yenilenir</CardDescription>
        <CardAction>
          <span className="text-3xl font-semibold tabular-nums">{data?.onlineCount ?? "–"}</span>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">Aktif ziyaretçiler</p>
          <ScrollArea className="h-56">
            {!data?.activeVisitors.length ? (
              <p className="py-10 text-center text-sm text-muted-foreground">Şu an kimse yok.</p>
            ) : (
              <ul className="grid gap-1 pr-3">
                {data.activeVisitors.map((v) => (
                  <li key={v._id}>
                    <button
                      type="button"
                      onClick={() => dispatch(analyticsActions.visitorOpened(v.visitorId))}
                      className="flex w-full items-center justify-between gap-3 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span aria-hidden>{flagOf(v.countryCode)}</span>
                        <span className="min-w-0">
                          <span className="block truncate">{pageLabel((v.lastPage ?? "/").replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/")}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {[v.city, v.country].filter(Boolean).join(", ") || "Konum yok"} · {SOURCE_CATEGORY_LABELS[v.trafficSource?.category ?? "direct"]}
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(v.lastActiveAt)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">Son 30 dakikanın olayları</p>
          <ScrollArea className="h-56">
            {!data?.recentEvents.length ? (
              <p className="py-10 text-center text-sm text-muted-foreground">Henüz olay yok.</p>
            ) : (
              <ul className="grid gap-1 pr-3">
                {data.recentEvents.map((e) => (
                  <li key={e._id} className="flex items-center justify-between gap-3 px-2 py-1.5 text-sm">
                    <span className="flex min-w-0 items-center gap-2">
                      <Badge variant={e.eventType === "conversion" ? "default" : e.eventType === "click" ? "secondary" : "outline"} className="shrink-0">
                        {e.eventType === "conversion" ? "Dönüşüm" : e.eventType === "click" ? "Tıklama" : "Sayfa"}
                      </Badge>
                      <span className="truncate">
                        {e.eventType === "conversion"
                          ? `${CONVERSION_LABELS[e.elementId ?? ""] ?? e.elementId}${e.buttonText ? ` · ${e.buttonText}` : ""}`
                          : e.eventType === "click"
                            ? e.buttonText || e.eventName
                            : e.pageUrl}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {e.city || e.country ? `${e.city || e.country} · ` : ""}
                      {timeAgo(e.createdAt)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
