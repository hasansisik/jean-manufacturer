import { Suspense } from "react";
import AppSidebar from "@/components/admin/AppSidebar";
import NavUser from "@/components/admin/NavUser";
import { SidebarInset, SidebarProvider } from "@/components/admin/ui/sidebar";
import { Skeleton } from "@/components/admin/ui/skeleton";

/** Admin pages are per-request (session cookie); no static shell or instant-navigation validation. */
export const instant = false;

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <SidebarProvider>
      <AppSidebar footer={<NavUser />} />
      <SidebarInset>
        <Suspense fallback={<Skeleton className="m-6 h-72" />}>{children}</Suspense>
      </SidebarInset>
    </SidebarProvider>
  );
}
