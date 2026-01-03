import type { Metadata } from "next";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/button";
import { siteConfig, whmcsUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Area",
  description:
    "Login, register, billing, and support tickets — powered by WHMCS with seamless ServeratechCloud branding.",
  alternates: {
    canonical: "/client-area",
  },
};

export default function ClientAreaPage() {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-16">
          <SectionHeading
            eyebrow="WHMCS"
            title="Client Area"
            description="Billing, automation, provisioning, and support live in our WHMCS system — the same system connected to the infrastructure."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a href={whmcsUrl(siteConfig.whmcs.loginPath)}>
              <Button className="w-full" size="lg">
                Login
              </Button>
            </a>
            <a href={whmcsUrl(siteConfig.whmcs.registerPath)}>
              <Button className="w-full" size="lg" variant="outline">
                Register
              </Button>
            </a>
            <a href={whmcsUrl(siteConfig.whmcs.cartPath)}>
              <Button className="w-full" size="lg" variant="outline">
                Order Services
              </Button>
            </a>
            <a href={whmcsUrl(siteConfig.whmcs.submitTicketPath)}>
              <Button className="w-full" size="lg" variant="outline">
                Open Ticket
              </Button>
            </a>
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-muted p-6 text-sm text-muted-foreground">
            If your WHMCS is hosted on a different domain/subdomain, set
            {" "}
            <span className="font-medium text-foreground">NEXT_PUBLIC_WHMCS_BASE_URL</span>
            {" "}
            to keep all client links consistent.
          </div>
        </Container>
      </section>
    </div>
  );
}
