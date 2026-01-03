import type { Metadata } from "next";

import { Container } from "@/components/container";
import { PricingTable } from "@/components/pricing-table";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig, whmcsAddToCartUrl, whmcsUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Web Hosting",
  description:
    "Shared and Business web hosting with cPanel, LiteSpeed, free SSL, daily backups, and email hosting.",
  alternates: {
    canonical: "/hosting",
  },
};

export default function HostingPage() {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Web Hosting"
            title="Fast, calm hosting with cPanel"
            description="Shared and Business hosting managed with WHM. Clear resources, predictable performance, and the tooling you already trust."
          />
 
          <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2 lg:grid-cols-3">
            {[
              "cPanel + WHM-managed accounts",
              "LiteSpeed web server",
              "Free SSL",
              "Daily backups",
              "Email hosting",
              "Security hardening routines",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-muted px-4 py-3"
              >
                {item}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Pricing"
            title="Transparent plans, ready for WHMCS"
            description="These tables are built to match WHMCS products. When you set WHMCS product IDs, the Order buttons will deep-link into your cart."
          />

          <PricingTable
            className="mt-10"
            plans={[
              {
                name: "Shared Hosting",
                description: "For personal sites and early projects.",
                price: "Rp 15.000/mo",
                features: [
                  "1 website",
                  "NVMe storage",
                  "Free SSL",
                  "Email accounts",
                  "Daily backups",
                ],
                cta: {
                  label: "Order Shared",
                  href: whmcsAddToCartUrl(siteConfig.whmcs.productIds.hostingShared),
                  external: true,
                },
              },
              {
                name: "Business Hosting",
                description: "For growing brands that need headroom.",
                price: "Rp 35.000/mo",
                badge: "Most chosen",
                highlight: true,
                features: [
                  "Multiple websites",
                  "More CPU/RAM allocation",
                  "Priority support routing",
                  "Daily backups",
                  "Email + deliverability hygiene",
                ],
                cta: {
                  label: "Order Business",
                  href: whmcsAddToCartUrl(siteConfig.whmcs.productIds.hostingBusiness),
                  external: true,
                },
              },
              {
                name: "Custom Hosting",
                description: "Need something exact? We can shape it.",
                price: "Let’s talk",
                features: [
                  "Custom resource limits",
                  "Migration planning",
                  "Staging and deployment workflows",
                  "Audit and hardening",
                ],
                cta: {
                  label: "Contact Sales",
                  href: "/contact",
                },
              },
            ]}
          />

          <div className="mt-10 rounded-3xl border border-border bg-muted p-6 text-sm text-muted-foreground">
            Prefer to manage everything from the client portal? Use the WHMCS Client Area:
            {" "}
            <a
              className="font-medium text-foreground underline underline-offset-4"
              href={whmcsUrl(siteConfig.whmcs.clientAreaPath)}
            >
              {whmcsUrl(siteConfig.whmcs.clientAreaPath)}
            </a>
            .
          </div>
        </Container>
      </section>
    </div>
  );
}
