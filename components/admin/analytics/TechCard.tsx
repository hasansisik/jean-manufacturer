import { localeNames, isLocale } from "@/i18n/config";
import { DEVICE_LABELS, type AnalyticsOverview, type NamedCount } from "@/lib/analytics-types";
import InsightCard from "@/components/admin/analytics/InsightCard";
import RankList from "@/components/admin/analytics/RankList";

const languageName = new Intl.DisplayNames(["tr"], { type: "language" });

const rows = (items: NamedCount[], label: (name: string) => string = (n) => n || "Bilinmiyor") =>
  items.map((i) => ({ key: i.name || "-", label: label(i.name), text: label(i.name), value: i.count, secondary: i.views ? `${i.views} gör.` : undefined }));

/** Device, browser, operating system and languages. */
export default function TechCard({ data }: { data: AnalyticsOverview }) {
  return (
    <InsightCard
      title="Cihaz ve dil"
      tabs={[
        { value: "device", label: "Cihaz", content: <RankList title="Cihazlar" rows={rows(data.devices, (n) => DEVICE_LABELS[n] ?? n)} /> },
        { value: "browser", label: "Tarayıcı", content: <RankList title="Tarayıcılar" rows={rows(data.browsers)} /> },
        { value: "os", label: "Sistem", content: <RankList title="İşletim sistemleri" rows={rows(data.os)} /> },
        {
          value: "locale",
          label: "Site dili",
          content: <RankList title="Sitede okunan dil" rows={rows(data.locales, (n) => (isLocale(n) ? localeNames[n] : n))} />,
        },
        {
          value: "language",
          label: "Tarayıcı dili",
          content: (
            <RankList
              title="Tarayıcı dilleri"
              rows={rows(data.languages, (n) => {
                try {
                  return languageName.of(n) ?? n;
                } catch {
                  return n;
                }
              })}
            />
          ),
        },
      ]}
    />
  );
}
