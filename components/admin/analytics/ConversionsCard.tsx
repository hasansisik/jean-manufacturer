"use client";

import { useAppDispatch } from "@/lib/store/hooks";
import { analyticsActions } from "@/lib/store/slices/analyticsSlice";
import { CONVERSION_LABELS, pageLabel, type AnalyticsOverview } from "@/lib/analytics-types";
import InsightCard from "@/components/admin/analytics/InsightCard";
import RankList from "@/components/admin/analytics/RankList";

/** Conversions (quote form, WhatsApp, phone, e-mail, AI summary) and the most clicked links/buttons. */
export default function ConversionsCard({ data }: { data: AnalyticsOverview }) {
  const dispatch = useAppDispatch();

  const conversions = [...data.conversions]
    .sort((a, b) => b.count - a.count)
    .map((c) => {
      const title = CONVERSION_LABELS[c.key] ?? c.key;
      return {
        key: c.key,
        label: title,
        text: title,
        sub: c.breakdown.length ? c.breakdown.slice(0, 5).map((b) => `${b.name} ${b.count}`).join(" · ") : undefined,
        value: c.count,
        secondary: `${c.uniqueCount} kişi`,
        onClick: () => dispatch(analyticsActions.actorsOpened({ kind: "conversion", key: c.key, title })),
      };
    });

  const clicks = data.topButtons.map((b) => ({
    key: `${b.page}-${b.buttonText}`,
    label: b.buttonText,
    text: `${b.buttonText} ${b.page} ${b.targetUrl ?? ""}`,
    sub: `${pageLabel(b.page, data.pageTitles)}${b.targetUrl ? ` → ${b.targetUrl}` : ""}`,
    value: b.clicks,
    secondary: `${b.uniqueClicks} kişi`,
    onClick: () => dispatch(analyticsActions.actorsOpened({ kind: "button", page: b.page, buttonText: b.buttonText, title: b.buttonText })),
  }));

  return (
    <InsightCard
      title="Dönüşümler ve tıklamalar"
      description="Satıra tıklayınca kimlerin yaptığı açılır"
      tabs={[
        { value: "conv", label: "Dönüşüm", content: <RankList title="Dönüşümler" rows={conversions} empty="Bu dönemde dönüşüm yok." /> },
        { value: "clicks", label: "Tıklanan bağlantılar", content: <RankList title="Tıklanan bağlantı ve butonlar" rows={clicks} /> },
      ]}
    />
  );
}
