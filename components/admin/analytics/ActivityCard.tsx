"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import type { AnalyticsOverview } from "@/lib/analytics-types";
import InsightCard from "@/components/admin/analytics/InsightCard";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/admin/ui/chart";

const config = { count: { label: "Sayfa görüntüleme", color: "oklch(0.45 0.13 255)" } } satisfies ChartConfig;
const DAYS: Record<number, string> = { 1: "Paz", 2: "Pzt", 3: "Sal", 4: "Çar", 5: "Per", 6: "Cum", 7: "Cmt" };

function Bars({ data, dataKey }: { data: { label: string; count: number }[]; dataKey: string }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-56 w-full">
      <BarChart data={data} margin={{ left: 0, right: 0, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={dataKey} tickLine={false} axisLine={false} tickMargin={6} interval="preserveStartEnd" minTickGap={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideIndicator />} />
        <Bar dataKey="count" fill="var(--color-count)" radius={3} />
      </BarChart>
    </ChartContainer>
  );
}

/** When people visit: hour of day and day of week (Istanbul time). */
export default function ActivityCard({ data }: { data: AnalyticsOverview }) {
  return (
    <InsightCard
      title="Ziyaret saatleri"
      description="Sayfa görüntülemelerinin saate ve güne dağılımı (İstanbul saati)"
      tabs={[
        { value: "hour", label: "Saat", content: <Bars dataKey="label" data={data.hours.map((h) => ({ label: `${String(h.hour).padStart(2, "0")}:00`, count: h.count }))} /> },
        { value: "day", label: "Gün", content: <Bars dataKey="label" data={data.weekdays.map((d) => ({ label: DAYS[d.day], count: d.count }))} /> },
      ]}
    />
  );
}
