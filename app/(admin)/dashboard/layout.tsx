import { Suspense } from "react";
import { adminFetch } from "@/lib/admin";
import AppSidebar from "@/components/admin/AppSidebar";
import NavUser from "@/components/admin/NavUser";
import { SidebarInset, SidebarProvider } from "@/components/admin/ui/sidebar";
import { Skeleton } from "@/components/admin/ui/skeleton";

/** Admin pages are per-request (session cookie); no static shell or instant-navigation validation. */
export const instant = false;

/** Verifies the session against the API (redirects to /admin-login if invalid). */
async function CurrentAdmin() {
  const { admin } = await adminFetch<{ admin: { name: string; email: string } }>("/auth/me");
  return <NavUser name={admin.name} email={admin.email} />;
}

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <SidebarProvider>
      <AppSidebar
        footer={
          <Suspense fallback={<Skeleton className="h-12 w-full rounded-md" />}>
            <CurrentAdmin />
          </Suspense>
        }
      />
      <SidebarInset>
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </SidebarInset>
    </SidebarProvider>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <Skeleton className="h-8 w-48" />
      <div className="grid gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-28" />
        ))}
      </div>
      <Skeleton className="h-72" />
    </div>
  );
}
