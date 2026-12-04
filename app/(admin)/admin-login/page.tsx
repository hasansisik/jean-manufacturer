import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Giriş" };

export default function AdminLoginPage({ searchParams }: PageProps<"/admin-login">) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Image src="/images/logo.jpg" alt="IEC" width={128} height={81} priority className="h-12 w-auto rounded-md" />
        </div>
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
