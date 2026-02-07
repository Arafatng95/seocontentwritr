"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background text-foreground">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Something went wrong</p>
        <h1 className="text-3xl font-semibold">We hit a snag</h1>
        <p className="mt-2 text-muted-foreground">Try refreshing or go back to the dashboard.</p>
      </div>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
