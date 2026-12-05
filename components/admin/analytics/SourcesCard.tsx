import { SOURCE_CATEGORY_LABELS, type AnalyticsOverview, type SourceCategory } from "@/lib/analytics-types";
import InsightCard from "@/components/admin/analytics/InsightCard";
import RankList from "@/components/admin/analytics/RankList";

/** Where visitors came from: summary by channel and every source in detail. */
export default function SourcesCard({ data }: { data: AnalyticsOverview }) {
  const byCategory = new Map<SourceCategory, number>();
  for (const s of data.sources) byCategory.set(s.category, (byCategory.get(s.category) ?? 0) + s.count);

  const channels = [...byCategory].map(([category, count]) => ({
    key: category,
    label: SOURCE_CATEGORY_LABELS[category] ?? category,
    text: SOURCE_CATEGORY_LABELS[category] ?? category,
    value: count,
  }));
  const detail = data.sources.map((s) => ({
    key: `${s.category}-${s.label}`,
    label: s.label || SOURCE_CATEGORY_LABELS[s.category],
    text: `${s.label} ${SOURCE_CATEGORY_LABELS[s.category]} ${s.queries.join(" ")}`,
    sub: [SOURCE_CATEGORY_LABELS[s.category], s.queries.length ? `Aramalar: ${s.queries.slice(0, 3).join(", ")}` : ""].filter(Boolean).join(" · "),
    value: s.count,
  }));
  const ai = data.sources
    .filter((s) => s.category === "ai")
    .map((s) => ({ key: s.label, label: s.label, text: s.label, value: s.count }));

  return (
    <InsightCard
      title="Trafik kaynakları"
      description="Ziyaretçinin siteye ilk geldiği yer"
      tabs={[
        { value: "channel", label: "Kanal", content: <RankList title="Kanallar" rows={channels} /> },
        { value: "detail", label: "Kaynak", content: <RankList title="Tüm kaynaklar" rows={detail} /> },
        { value: "ai", label: "Yapay zekâ", content: <RankList title="Yapay zekâ asistanları" rows={ai} empty="Bu dönemde yapay zekâdan gelen yok." /> },
      ]}
    />
  );
}
