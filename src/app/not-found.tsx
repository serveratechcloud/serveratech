import Link from "next/link";

import { Button } from "@/components/button";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="py-20">
      <div className="max-w-xl rounded-3xl border border-border bg-muted p-8">
        <div className="text-sm font-semibold">404</div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          This page doesn’t exist.
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          The infrastructure stays awake — but this route doesn’t.
        </p>
        <div className="mt-6">
          <Link href="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    </Container>
  );
}
