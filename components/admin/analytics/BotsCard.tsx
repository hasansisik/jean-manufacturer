import type { AnalyticsOverview } from "@/lib/analytics-types";
import InsightCard from "@/components/admin/analytics/InsightCard";
import RankList from "@/components/admin/analytics/RankList";

/** Filtered-out bots. They never count; this only shows what was removed. */
export default function BotsCard({ data }: { data: AnalyticsOverview }) {
  const rows = data.bots.map((b) => ({
    key: b.name,
    label: b.name,
    text: b.name,
    sub: b.name === "Etkileşimsiz ziyaret" ? "Fare, dokunma ya da tuş hareketi olmadan açılan sayfalar" : undefined,
    value: b.count,
    secondary: b.hits ? `${b.hits} sayfa` : undefined,
  }));
  return (
    <InsightCard title="Ayıklanan botlar" description="Arama motoru, yapay zekâ tarayıcıları ve otomatik ziyaretler. Hiçbir sayıya girmez.">
      <RankList title="Ayıklanan botlar" rows={rows} empty="Bu dönemde bot ziyareti yok." />
    </InsightCard>
  );
}
