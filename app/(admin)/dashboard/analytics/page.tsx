import type { Metadata } from "next";
import AnalyticsView from "@/components/admin/views/AnalyticsView";

export const metadata: Metadata = { title: "Analitik" };

export default function AnalyticsPage() {
  return <AnalyticsView />;
}
