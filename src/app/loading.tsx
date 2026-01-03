import { Container } from "@/components/container";

export default function Loading() {
  return (
    <Container className="py-20">
      <div className="max-w-xl rounded-3xl border border-border bg-muted p-8">
        <div className="text-sm font-semibold">Loading</div>
        <div className="mt-3 text-sm text-muted-foreground">
          Bringing the next layer online.
        </div>
        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-border">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-accent" />
        </div>
      </div>
    </Container>
  );
}
