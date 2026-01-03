"use client";

import * as React from "react";

import { Button } from "@/components/button";
import { Container } from "@/components/container";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-20">
      <div className="max-w-xl rounded-3xl border border-border bg-muted p-8">
        <div className="text-sm font-semibold">Something went wrong</div>
        <div className="mt-3 text-sm text-muted-foreground">
          The system encountered an unexpected error. Try again — if it persists,
          contact support.
        </div>
        <div className="mt-6">
          <Button onClick={reset}>Try again</Button>
        </div>
      </div>
    </Container>
  );
}
