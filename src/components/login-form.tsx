"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";

export function LoginForm() {
  const router = useRouter();
  const { notify } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      notify({
        title: "Login failed",
        description: error.message,
        variant: "error"
      });
    } else {
      notify({ title: "Welcome back", description: "Redirecting to dashboard..." });
      router.push("/dashboard");
    }

    setLoading(false);
  }

  async function handleMagicLink() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ email });

    if (error) {
      notify({ title: "Magic link failed", description: error.message, variant: "error" });
    } else {
      notify({
        title: "Check your inbox",
        description: "We sent a sign-in link to your email."
      });
    }
    setLoading(false);
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Sign in to SERPWriter</CardTitle>
        <p className="text-sm text-muted-foreground">
          Use your email and password, or request a secure magic link.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Signing in..." : "Sign in"}
          </Button>
          <Button
            className="w-full"
            disabled={loading || !email}
            type="button"
            variant="outline"
            onClick={handleMagicLink}
          >
            Send magic link
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
