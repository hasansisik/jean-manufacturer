"use client";

import { useActionState, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { login, type LoginState } from "@/app/(admin)/actions";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Input } from "@/components/admin/ui/input";
import { Label } from "@/components/admin/ui/label";

export default function LoginForm({ notice }: { notice?: ReactNode }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Yönetici girişi</CardTitle>
        <CardDescription>Panele erişmek için admin hesabınızla giriş yapın.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="grid gap-5">
          {!state.error && notice}
          <div className="grid gap-2">
            <Label htmlFor="email">E-posta</Label>
            {/* React resets the form after an action; keep the email the user typed */}
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              autoFocus
              defaultValue={state.email}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Şifre</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          {state.error && (
            <p className="text-sm text-destructive" role="alert" data-testid="login-error">
              {state.error}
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
