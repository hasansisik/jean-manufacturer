import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { formatDuration, type AnalyticsOverview } from "@/lib/analytics-types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";

const nf = new Intl.NumberFormat("tr-TR");

/** % change against the previous period of the same length. */
function Delta({ now, before, inverse = false, suffix = "%" }: { now: number; before: number; inverse?: boolean; suffix?: string }) {
  if (!before && !now) return <span className="text-xs text-muted-foreground">—</span>;
  const change = before ? ((now - before) / before) * 100 : 100;
  const rounded = Math.round(change * 10) / 10;
  const good = inverse ? rounded < 0 : rounded > 0;
  const Icon = rounded === 0 ? Minus : rounded > 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${rounded === 0 ? "text-muted-foreground" : good ? "text-emerald-600" : "text-red-600"}`}>
      <Icon className="size-3.5" />
      {Math.abs(rounded).toLocaleString("tr-TR")}
      {suffix}
    </span>
  );
}

export default function KpiCards({ data }: { data: AnalyticsOverview }) {
  const { stats, previous } = data;
  const cards = [
    {
      label: "Tekil ziyaretçi",
      value: nf.format(stats.visitors),
      delta: <Delta now={stats.visitors} before={previous.visitors} />,
      hint: `${nf.format(stats.newVisitors)} yeni · ${nf.format(stats.returningVisitors)} geri gelen`,
    },
    {
      label: "Sayfa görüntüleme",
      value: nf.format(stats.pageviews),
      delta: <Delta now={stats.pageviews} before={previous.pageviews} />,
      hint: `${nf.format(stats.uniquePageviews)} tekil · kişi başı ${stats.pagesPerVisitor.toLocaleString("tr-TR")} sayfa`,
    },
    {
      label: "Dönüşüm",
      value: nf.format(stats.conversions),
      delta: <Delta now={stats.conversions} before={previous.conversions} />,
      hint: stats.visitors ? `Ziyaretçilerin %${((stats.conversions / stats.visitors) * 100).toFixed(1)}'i kadar` : "Form, WhatsApp, telefon, e-posta",
    },
    {
      label: "Hemen çıkma oranı",
      value: `%${stats.bounceRate.toLocaleString("tr-TR")}`,
      delta: <Delta now={stats.bounceRate} before={previous.bounceRate} inverse />,
      hint: "Tek sayfa görüp hiçbir şeye tıklamadan çıkanlar",
    },
    {
      label: "Ortalama süre",
      value: formatDuration(stats.avgDuration),
      hint: "Kişi başına sitede geçen etkin süre",
    },
    {
      label: "Teklif talebi",
      value: nf.format(stats.leads),
      hint: stats.newLeads ? `${nf.format(stats.newLeads)} talep okunmayı bekliyor` : "Seçili dönemde gelen form",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
      {cards.map((c) => (
        <Card key={c.label} className="gap-1">
          <CardHeader className="gap-1">
            <CardDescription>{c.label}</CardDescription>
            <CardTitle className="flex items-baseline gap-2 text-2xl tabular-nums">
              {c.value}
              {c.delta}
            </CardTitle>
            <p className="text-xs text-muted-foreground">{c.hint}</p>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
