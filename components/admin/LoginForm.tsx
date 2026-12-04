"use client";

import { useRouter } from "next/navigation";
import type { FormEvent, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { login, selectAuth } from "@/lib/store/slices/authSlice";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";

export default function LoginForm({ notice }: { notice?: ReactNode }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loginStatus, error } = useAppSelector(selectAuth);
  const pending = loginStatus === "loading" || loginStatus === "succeeded";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const result = await dispatch(login({ email: String(form.get("email")), password: String(form.get("password")) }));
    if (login.fulfilled.match(result)) router.replace("/dashboard");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Yönetici girişi</CardTitle>
        <CardDescription>Panele erişmek için admin hesabınızla giriş yapın.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-5">
          {loginStatus !== "failed" && notice}
          <div className="grid gap-2">
            <Label htmlFor="email">E-posta</Label>
            <Input id="email" name="email" type="email" autoComplete="username" required autoFocus />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Şifre</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          {loginStatus === "failed" && error && (
            <p className="text-sm text-destructive" role="alert" data-testid="login-error">
              {error}
            </p>
          )}
          <Button type="submit" disabled={pending} className="w-full">
            {pending && <Loader2 className="animate-spin" />}
            Giriş yap
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
