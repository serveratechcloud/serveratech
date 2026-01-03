import Link from "next/link";

import { Button } from "@/components/button";
import { Card, CardContent, CardHeader } from "@/components/card";
import { cn } from "@/lib/utils";

type Feature = string;

type PricingPlan = {
  name: string;
  description: string;
  price: string;
  badge?: string;
  features: Feature[];
  cta: {
    label: string;
    href: string;
    external?: boolean;
  };
  highlight?: boolean;
};

export function PricingTable({
  plans,
  className,
}: {
  plans: PricingPlan[];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-3", className)}>
      {plans.map((plan) => (
        <Card
          key={plan.name}
          className={cn(
            "relative overflow-hidden",
            plan.highlight && "border-accent/50"
          )}
        >
          {plan.highlight ? (
            <div className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              {plan.badge ?? "Recommended"}
            </div>
          ) : null}
          <CardHeader className="space-y-2">
            <div className="text-sm font-semibold">{plan.name}</div>
            <div className="text-sm text-muted-foreground">
              {plan.description}
            </div>
            <div className="pt-2 text-3xl font-semibold tracking-tight">
              {plan.price}
            </div>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-2 text-sm text-muted-foreground">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              {plan.cta.external ? (
                <a href={plan.cta.href}>
                  <Button className="w-full" variant={plan.highlight ? "primary" : "outline"}>
                    {plan.cta.label}
                  </Button>
                </a>
              ) : (
                <Link href={plan.cta.href}>
                  <Button className="w-full" variant={plan.highlight ? "primary" : "outline"}>
                    {plan.cta.label}
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
