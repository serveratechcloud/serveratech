import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { siteConfig, whmcsUrl } from "@/lib/site";

const nav = [
  { href: "/hosting", label: "Web Hosting" },
  { href: "/vps-cloud", label: "VPS Cloud" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/support", label: "Support" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-lg bg-accent" />
            <span className="text-sm font-semibold tracking-tight">
              {siteConfig.name}
            </span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/client-area" className="hidden sm:block">
            <Button variant="outline" size="sm">
              Client Area
            </Button>
          </Link>
          <a href={whmcsUrl(siteConfig.whmcs.cartPath)} className="hidden sm:block">
            <Button size="sm">Get Started</Button>
          </a>
        </div>
      </Container>
    </header>
  );
}
