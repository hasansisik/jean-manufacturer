"use client";

import { useAppDispatch } from "@/lib/store/hooks";
import { analyticsActions } from "@/lib/store/slices/analyticsSlice";
import { pageLabel, type AnalyticsOverview } from "@/lib/analytics-types";
import InsightCard from "@/components/admin/analytics/InsightCard";
import RankList from "@/components/admin/analytics/RankList";

/** Most viewed, entry and exit pages. Pages are grouped across languages. */
export default function PagesCard({ data }: { data: AnalyticsOverview }) {
  const dispatch = useAppDispatch();
  const titles = data.pageTitles;
  const open = (page: string) => dispatch(analyticsActions.actorsOpened({ kind: "page", page, title: pageLabel(page, titles) }));

  const viewed = data.topPages.map((p) => ({
    key: p.page,
    label: pageLabel(p.page, titles),
    text: `${pageLabel(p.page, titles)} ${p.page}`,
    sub: `${p.page} · ${p.locales.map((l) => `${l.locale.toUpperCase()} ${l.views}`).join(" · ")}`,
    value: p.visitors,
    secondary: `${p.views} gör.`,
    onClick: () => open(p.page),
  }));
  const simple = (list: { page: string; count: number }[]) =>
    list.map((p) => ({
      key: p.page,
      label: pageLabel(p.page, titles),
      text: `${pageLabel(p.page, titles)} ${p.page}`,
      sub: p.page,
      value: p.count,
      onClick: () => open(p.page),
    }));
  const entry = simple(data.entryPages);
  const exit = simple(data.exitPages);

  return (
    <InsightCard
      title="Sayfalar"
      description="Tekil ziyaretçiye göre; satıra tıklayınca o sayfayı kimlerin gezdiği açılır"
      tabs={[
        { value: "top", label: "En çok gezilen", content: <RankList title="En çok gezilen sayfalar" rows={viewed} /> },
        { value: "entry", label: "Giriş sayfası", content: <RankList title="Giriş sayfaları" rows={entry} /> },
        { value: "exit", label: "Çıkış sayfası", content: <RankList title="Çıkış sayfaları" rows={exit} /> },
      ]}
    />
  );
}
