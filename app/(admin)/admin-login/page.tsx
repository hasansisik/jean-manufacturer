import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Giriş" };

export default function AdminLoginPage({ searchParams }: PageProps<"/admin-login">) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-6">
      <div className="w-full max-w-sm">
        <p className="mb-8 text-center text-2xl font-semibold tracking-[0.2em]">EIC</p>
        {/* The form renders immediately; only the notice depends on the URL. */}
        <LoginForm
          notice={
            <Suspense fallback={null}>
              <ExpiredNotice searchParams={searchParams} />
            </Suspense>
          }
        />
      </div>
    </main>
  );
}

async function ExpiredNotice({ searchParams }: Pick<PageProps<"/admin-login">, "searchParams">) {
  const { expired } = await searchParams;
  if (expired !== "1") return null;
  return (
    <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
      Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.
    </p>
  );
}
