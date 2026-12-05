"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { tr } from "date-fns/locale";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import type { TimelinePoint } from "@/lib/analytics-types";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/admin/ui/chart";
import { ToggleGroup, ToggleGroupItem } from "@/components/admin/ui/toggle-group";

const config = {
  // The admin theme's chart tokens are greyscale; series need distinct hues
  visitors: { label: "Ziyaretçi", color: "oklch(0.45 0.13 255)" },
  pageviews: { label: "Sayfa görüntüleme", color: "oklch(0.68 0.12 230)" },
  events: { label: "Tıklama", color: "oklch(0.75 0.15 70)" },
  conversions: { label: "Dönüşüm", color: "oklch(0.62 0.15 155)" },
} satisfies ChartConfig;

type Metric = keyof typeof config;

export default function TrafficChart({ data, hourly }: { data: TimelinePoint[]; hourly: boolean }) {
  const [metrics, setMetrics] = useState<Metric[]>(["visitors", "pageviews"]);
  const label = (v: string) => (hourly ? v : format(parseISO(v), data.length > 120 ? "MMM yy" : "d MMM", { locale: tr }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ziyaret grafiği</CardTitle>
        <CardDescription>{hourly ? "Saat saat (İstanbul saati)" : "Gün gün"} ziyaretçi, sayfa görüntüleme, tıklama ve dönüşüm</CardDescription>
        <CardAction>
          <ToggleGroup
            type="multiple"
            variant="outline"
            size="sm"
            value={metrics}
            onValueChange={(v) => v.length && setMetrics(v as Metric[])}
            className="flex-wrap"
          >
            {(Object.keys(config) as Metric[]).map((m) => (
              <ToggleGroupItem key={m} value={m} className="px-2.5 text-xs">
                {config[m].label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-72 w-full">
          <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
            <defs>
              {metrics.map((m) => (
                <linearGradient key={m} id={`fill-${m}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={`var(--color-${m})`} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={`var(--color-${m})`} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} minTickGap={24} tickFormatter={label} />
            <YAxis tickLine={false} axisLine={false} width={36} allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent labelFormatter={(v) => label(String(v))} indicator="dot" />} />
            {metrics.map((m) => (
              <Area key={m} dataKey={m} type="monotone" stroke={`var(--color-${m})`} strokeWidth={2} fill={`url(#fill-${m})`} />
            ))}
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
