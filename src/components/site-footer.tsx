import Link from "next/link";

import { Container } from "@/components/container";
import { siteConfig, whmcsUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="text-sm font-semibold">{siteConfig.name}</div>
            <p className="text-sm text-muted-foreground">
              Quiet infrastructure for real workloads.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="font-semibold">Products</div>
            <div className="grid gap-1 text-muted-foreground">
              <Link href="/hosting" className="hover:text-foreground">
                Web Hosting
              </Link>
              <Link href="/vps-cloud" className="hover:text-foreground">
                VPS Cloud
              </Link>
              <Link href="/infrastructure" className="hover:text-foreground">
                Infrastructure
              </Link>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="font-semibold">Client</div>
            <div className="grid gap-1 text-muted-foreground">
              <a href={whmcsUrl(siteConfig.whmcs.loginPath)} className="hover:text-foreground">
                Login
              </a>
              <a href={whmcsUrl(siteConfig.whmcs.registerPath)} className="hover:text-foreground">
                Register
              </a>
              <a href={whmcsUrl(siteConfig.whmcs.submitTicketPath)} className="hover:text-foreground">
                Support Tickets
              </a>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="font-semibold">Company</div>
            <div className="grid gap-1 text-muted-foreground">
              <Link href="/about" className="hover:text-foreground">
                About
              </Link>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
              <Link href="/support" className="hover:text-foreground">
                Support & Knowledge Base
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href={whmcsUrl("/terms.php")} className="hover:text-foreground">
              Terms
            </a>
            <a href={whmcsUrl("/privacy.php")} className="hover:text-foreground">
              Privacy
            </a>
            <a href={whmcsUrl("/status")} className="hover:text-foreground">
              Status
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
