"use client";

import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { fetchOverview, selectOverview, selectRange } from "@/lib/store/slices/analyticsSlice";
import { rangeKey } from "@/lib/analytics-types";
import PageHeader from "@/components/admin/PageHeader";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import DateRangeFilter from "@/components/admin/analytics/DateRangeFilter";
import KpiCards from "@/components/admin/analytics/KpiCards";
import TrafficChart from "@/components/admin/analytics/TrafficChart";
import RealtimeCard from "@/components/admin/analytics/RealtimeCard";
import PagesCard from "@/components/admin/analytics/PagesCard";
import SourcesCard from "@/components/admin/analytics/SourcesCard";
import GeoCard from "@/components/admin/analytics/GeoCard";
import TechCard from "@/components/admin/analytics/TechCard";
import ConversionsCard from "@/components/admin/analytics/ConversionsCard";
import ActivityCard from "@/components/admin/analytics/ActivityCard";
import BotsCard from "@/components/admin/analytics/BotsCard";
import VisitorsTable from "@/components/admin/analytics/VisitorsTable";
import EventFeed from "@/components/admin/analytics/EventFeed";
import VisitorDialog from "@/components/admin/analytics/VisitorDialog";
import ActorsDialog from "@/components/admin/analytics/ActorsDialog";
import TrackingSettings from "@/components/admin/analytics/TrackingSettings";
import { Button } from "@/components/admin/ui/button";

export default function AnalyticsView() {
  const dispatch = useAppDispatch();
  const range = useAppSelector(selectRange);
  const { data, status, error } = useAppSelector(selectOverview);
  const key = rangeKey(range);
  const idle = status === "idle";

  // Loads when the period changes (or after the data was cleared); the thunk skips a key it already has
  useEffect(() => {
    dispatch(fetchOverview());
  }, [dispatch, key, idle]);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Analitik" }]}
        title="Analitik"
        description="Siteye gelen gerçek ziyaretçiler. Botlar ve panel kullanımı sayılmaz."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {data && <TrackingSettings enabled={data.trackingEnabled} />}
            <DateRangeFilter />
            <Button
              variant="outline"
              size="icon"
              onClick={() => dispatch(fetchOverview({ force: true }))}
              disabled={status === "loading"}
              aria-label="Yenile"
              title="Yenile"
            >
              <RotateCw className={status === "loading" ? "animate-spin" : ""} />
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 p-6">
        {status === "failed" && !data ? (
          <ErrorBlock message={error ?? "Analitik verileri alınamadı."} onRetry={() => dispatch(fetchOverview({ force: true }))} />
        ) : !data ? (
          <LoadingBlock rows={8} />
        ) : (
          <div className={`grid gap-6 ${status === "loading" ? "opacity-60 transition-opacity" : ""}`}>
            <KpiCards data={data} />
            <TrafficChart data={data.timeline} hourly={data.range.hourly} />
            <RealtimeCard />
            <div className="grid gap-6 xl:grid-cols-2">
              <PagesCard data={data} />
              <SourcesCard data={data} />
              <GeoCard data={data} />
              <ConversionsCard data={data} />
              <TechCard data={data} />
              <ActivityCard data={data} />
            </div>
            <VisitorsTable />
            <div className="grid gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <EventFeed />
              </div>
              <BotsCard data={data} />
            </div>
          </div>
        )}
      </div>

      <VisitorDialog />
      <ActorsDialog />
    </>
  );
}
