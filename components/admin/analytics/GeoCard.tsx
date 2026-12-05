import { flagOf, type AnalyticsOverview } from "@/lib/analytics-types";
import InsightCard from "@/components/admin/analytics/InsightCard";
import RankList from "@/components/admin/analytics/RankList";

/** Visitors by country and by city (with region). */
export default function GeoCard({ data }: { data: AnalyticsOverview }) {
  const countries = data.countries.map((c) => ({
    key: c.country,
    label: c.country,
    text: c.country,
    prefix: <span aria-hidden>{flagOf(c.code)}</span>,
    value: c.count,
  }));
  const cities = data.cities.map((c) => ({
    key: `${c.country}-${c.city}`,
    label: c.city,
    text: `${c.city} ${c.region ?? ""} ${c.country}`,
    sub: [c.region && c.region !== c.city ? c.region : "", c.country].filter(Boolean).join(", "),
    prefix: <span aria-hidden>{flagOf(c.code)}</span>,
    value: c.count,
  }));

  return (
    <InsightCard
      title="Konum"
      description="Ziyaretçilerin ülkesi ve şehri (il)"
      tabs={[
        { value: "country", label: "Ülke", content: <RankList title="Ülkeler" rows={countries} /> },
        { value: "city", label: "Şehir", content: <RankList title="Şehirler" rows={cities} /> },
      ]}
    />
  );
}
