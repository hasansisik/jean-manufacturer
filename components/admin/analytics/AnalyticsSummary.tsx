"use client";

import Link from "next/link";
import { useEffect } from "react";
import { format, parseISO } from "date-fns";
import { tr } from "date-fns/locale";
import { ArrowRight } from "lucide-react";
import { Area, AreaChart, XAxis } from "recharts";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { fetchSummary, selectSummary } from "@/lib/store/slices/analyticsSlice";
import { CONVERSION_LABELS, flagOf, pageLabel, SOURCE_CATEGORY_LABELS, type SourceCategory } from "@/lib/analytics-types";
import { Delta } from "@/components/admin/analytics/KpiCards";
import RankList from "@/components/admin/analytics/RankList";
import { Button } from "@/components/admin/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/admin/ui/chart";
import { Skeleton } from "@/components/admin/ui/skeleton";

const nf = new Intl.NumberFormat("tr-TR");
const chartConfig = {
  visitors: { label: "Ziyaretçi", color: "oklch(0.45 0.13 255)" },
  pageviews: { label: "Sayfa görüntüleme", color: "oklch(0.68 0.12 230)" },
} satisfies ChartConfig;

/** Last 7 days of site analytics on the dashboard home, linking to the full page. */
export default function AnalyticsSummary() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector(selectSummary);

  useEffect(() => {
    dispatch(fetchSummary());
  }, [dispatch]);

  const link = (
    <Button variant="outline" size="sm" asChild>
      <Link href="/dashboard/analytics">
        Analitik
        <ArrowRight />
      </Link>
    </Button>
  );

  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Site analitiği</CardTitle>
          <CardDescription>{status === "failed" ? error : "Son 7 gün yükleniyor…"}</CardDescription>
          <CardAction>{link}</CardAction>
        </CardHeader>
        {status !== "failed" && (
          <CardContent>
            <Skeleton className="h-40" />
          </CardContent>
        )}
      </Card>
    );
  }

  const { stats, previous } = data;
  const kpis = [
    { label: "Şu an sitede", value: nf.format(data.onlineCount), delta: null },
    { label: "Tekil ziyaretçi", value: nf.format(stats.visitors), delta: <Delta now={stats.visitors} before={previous.visitors} /> },
    { label: "Sayfa görüntüleme", value: nf.format(stats.pageviews), delta: <Delta now={stats.pageviews} before={previous.pageviews} /> },
    { label: "Dönüşüm", value: nf.format(stats.conversions), delta: <Delta now={stats.conversions} before={previous.conversions} /> },
  ];

  const channels = new Map<SourceCategory, number>();
  for (const s of data.sources) channels.set(s.category, (channels.get(s.category) ?? 0) + s.count);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Site analitiği</CardTitle>
        <CardDescription>Son 7 gün, önceki 7 günle karşılaştırmalı · yalnızca gerçek ziyaretçiler</CardDescription>
        <CardAction>{link}</CardAction>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">{k.label}</p>
              <p className="mt-1 flex items-baseline gap-2 text-2xl font-semibold tabular-nums">
                {k.value}
                {k.delta}
              </p>
            </div>
          ))}
        </div>

        <ChartContainer config={chartConfig} className="aspect-auto h-40 w-full">
          <AreaChart data={data.timeline} margin={{ left: 4, right: 4, top: 4 }}>
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={6} tickFormatter={(v) => format(parseISO(v), "d MMM", { locale: tr })} />
            <ChartTooltip content={<ChartTooltipContent labelFormatter={(v) => format(parseISO(String(v)), "d MMMM", { locale: tr })} indicator="dot" />} />
            <Area dataKey="pageviews" type="monotone" stroke="var(--color-pageviews)" fill="var(--color-pageviews)" fillOpacity={0.12} strokeWidth={2} />
            <Area dataKey="visitors" type="monotone" stroke="var(--color-visitors)" fill="var(--color-visitors)" fillOpacity={0.18} strokeWidth={2} />
          </AreaChart>
        </ChartContainer>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <p className="mb-2 text-sm font-medium">En çok gezilen sayfalar</p>
            <RankList
              title="Sayfalar"
              limit={5}
              rows={data.topPages.map((p) => ({ key: p.page, label: pageLabel(p.page, data.pageTitles), text: p.page, value: p.visitors }))}
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Kaynaklar</p>
            <RankList
              title="Kanallar"
              limit={5}
              rows={[...channels].map(([c, n]) => ({ key: c, label: SOURCE_CATEGORY_LABELS[c] ?? c, text: c, value: n }))}
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Ülkeler</p>
            <RankList
              title="Ülkeler"
              limit={5}
              rows={data.countries.map((c) => ({ key: c.country, label: c.country, text: c.country, prefix: <span aria-hidden>{flagOf(c.code)}</span>, value: c.count }))}
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Dönüşümler</p>
            <RankList
              title="Dönüşümler"
              limit={5}
              empty="Son 7 günde dönüşüm yok."
              rows={[...data.conversions]
                .sort((a, b) => b.count - a.count)
                .map((c) => ({ key: c.key, label: CONVERSION_LABELS[c.key] ?? c.key, text: c.key, value: c.count }))}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
