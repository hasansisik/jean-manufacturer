"use client";

import { useEffect, type ReactNode } from "react";
import { MousePointerClick, FileText, Target } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { analyticsActions, fetchVisitorTimeline, selectOpenVisitorId, selectTimeline } from "@/lib/store/slices/analyticsSlice";
import { CONVERSION_LABELS, DEVICE_LABELS, flagOf, SOURCE_CATEGORY_LABELS } from "@/lib/analytics-types";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { dateTime } from "@/components/admin/analytics/time";
import { Badge } from "@/components/admin/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/admin/ui/dialog";
import { ScrollArea } from "@/components/admin/ui/scroll-area";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="truncate text-sm">{children || "—"}</dd>
    </div>
  );
}

const ICONS = { page_view: FileText, click: MousePointerClick, conversion: Target } as const;

/** One visitor: who, where from, and every page and click in order. */
export default function VisitorDialog() {
  const dispatch = useAppDispatch();
  const visitorId = useAppSelector(selectOpenVisitorId);
  const { data, status, error } = useAppSelector(selectTimeline);

  useEffect(() => {
    if (visitorId) dispatch(fetchVisitorTimeline(visitorId));
  }, [dispatch, visitorId]);

  const v = data?.visitor;

  return (
    <Dialog open={!!visitorId} onOpenChange={(open) => !open && dispatch(analyticsActions.visitorClosed())}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {v ? (
              <>
                <span aria-hidden>{flagOf(v.countryCode)}</span>
                {[v.city, v.country].filter(Boolean).join(", ") || "Konum yok"}
                {v.isBot && <Badge variant="outline">{v.botName ?? "Bot"}</Badge>}
              </>
            ) : (
              "Ziyaretçi"
            )}
          </DialogTitle>
          <DialogDescription>Ziyaretçinin bilgileri ve gezinme geçmişi</DialogDescription>
        </DialogHeader>

        {status === "failed" ? (
          <ErrorBlock message={error ?? "Alınamadı."} onRetry={() => visitorId && dispatch(fetchVisitorTimeline(visitorId))} />
        ) : !data || !v ? (
          <LoadingBlock rows={5} />
        ) : (
          <div className="grid gap-5">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-lg border p-4 sm:grid-cols-4">
              <Field label="Kaynak">{v.trafficSource?.label || "Doğrudan"}</Field>
              <Field label="Kanal">{SOURCE_CATEGORY_LABELS[v.trafficSource?.category ?? "direct"]}</Field>
              <Field label="Bölge">{v.region}</Field>
              <Field label="IP (kısaltılmış)">{v.ip}</Field>
              <Field label="Cihaz">{DEVICE_LABELS[v.device ?? "desktop"]}</Field>
              <Field label="Tarayıcı / sistem">
                {v.browser} · {v.os}
              </Field>
              <Field label="Ekran">{v.screen}</Field>
              <Field label="Dil">{[v.siteLocale?.toUpperCase(), v.language].filter(Boolean).join(" · ")}</Field>
              <Field label="İlk ziyaret">{dateTime(v.createdAt)}</Field>
              <Field label="Son görülme">{dateTime(v.lastActiveAt)}</Field>
              <Field label="Ziyaret sayısı">{v.visitCount}</Field>
              <Field label="Sayfa / olay">
                {v.pageViewsCount} / {v.eventsCount}
              </Field>
              {v.trafficSource?.query && <Field label="Arama">{v.trafficSource.query}</Field>}
              {v.utm?.campaign && <Field label="Kampanya">{v.utm.campaign}</Field>}
              {v.trafficSource?.referrer && (
                <div className="col-span-2 min-w-0 sm:col-span-4">
                  <dt className="text-xs text-muted-foreground">Yönlendiren adres</dt>
                  <dd className="truncate text-sm">{v.trafficSource.referrer}</dd>
                </div>
              )}
              {v.isBot && v.userAgent && (
                <div className="col-span-2 sm:col-span-4">
                  <dt className="text-xs text-muted-foreground">Tarayıcı kimliği</dt>
                  <dd className="text-xs break-all">{v.userAgent}</dd>
                </div>
              )}
            </dl>

            <div>
              <p className="mb-2 text-sm font-medium">Gezinme geçmişi ({data.events.length})</p>
              <ScrollArea className="h-[40vh] pr-3">
                <ol className="relative ml-3 grid gap-0.5 border-l pl-5">
                  {data.events.map((e) => {
                    const Icon = ICONS[e.eventType] ?? FileText;
                    return (
                      <li key={e._id} className="relative py-1.5">
                        <span className="absolute top-2 -left-[28.5px] flex size-4 items-center justify-center rounded-full border bg-background">
                          <Icon className="size-2.5" />
                        </span>
                        <div className="flex items-baseline justify-between gap-3 text-sm">
                          <span className="min-w-0 truncate">
                            {e.eventType === "conversion" ? (
                              <strong>
                                {CONVERSION_LABELS[e.elementId ?? ""] ?? e.elementId}
                                {e.buttonText ? ` · ${e.buttonText}` : ""}
                              </strong>
                            ) : e.eventType === "click" ? (
                              <>Tıkladı: {e.buttonText || e.eventName}</>
                            ) : (
                              e.pageUrl
                            )}
                          </span>
                          <span className="shrink-0 text-xs text-muted-foreground">{dateTime(e.createdAt)}</span>
                        </div>
                        {e.eventType !== "page_view" && (
                          <div className="truncate text-xs text-muted-foreground">
                            {e.pageUrl}
                            {e.targetUrl ? ` → ${e.targetUrl}` : ""}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </ScrollArea>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
