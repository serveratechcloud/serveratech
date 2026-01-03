import type { Metadata } from "next";

import { Container } from "@/components/container";
import { PricingTable } from "@/components/pricing-table";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig, whmcsAddToCartUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "VPS Cloud",
  description:
    "Proxmox-powered VPS with NVMe storage, predictable resources, and clean isolation for production workloads.",
  alternates: {
    canonical: "/vps-cloud",
  },
};

export default function VpsCloudPage() {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-16">
          <SectionHeading
            eyebrow="VPS Cloud"
            title="Proxmox-powered VPS that feels solid"
            description="KVM virtualization on Proxmox VE with resource isolation and NVMe-backed storage. Designed for developers, startups, and production workloads that must not stutter."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-border bg-muted p-6">
                <div className="text-sm font-semibold">Why Proxmox VE</div>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  Proxmox gives us a clean operational model: clustered nodes, KVM
                  isolation, and a predictable path to scale. Your VPS lives in a
                  system designed for virtualization — not a script patched on top.
                </p>
                <div className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                  {[
                    "KVM isolation",
                    "NVMe storage",
                    "Predictable allocations",
                    "Monitoring routines",
                    "Backup strategy",
                    "Clear upgrade path",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-border bg-card px-4 py-3"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="text-sm font-semibold">Use cases</div>
                <div className="mt-3 grid gap-3 text-sm text-muted-foreground">
                  <div className="rounded-2xl border border-border bg-muted p-4">
                    Developers: clean environments, fast provisioning.
                  </div>
                  <div className="rounded-2xl border border-border bg-muted p-4">
                    Startups: scale without changing platforms.
                  </div>
                  <div className="rounded-2xl border border-border bg-muted p-4">
                    Production: stable resources and predictable behavior.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Plans"
            title="Choose your baseline. Upgrade without drama."
            description="vCPU, RAM, NVMe storage, and bandwidth presented clearly. Ordering is handled by WHMCS for billing and provisioning."
          />

          <PricingTable
            className="mt-10"
            plans={[
              {
                name: "Starter",
                description: "For side projects and small services.",
                price: "Rp 75.000/mo",
                features: [
                  "1 vCPU",
                  "2 GB RAM",
                  "25 GB NVMe",
                  "1 TB bandwidth",
                  "Root access",
                ],
                cta: {
                  label: "Order Starter",
                  href: whmcsAddToCartUrl(siteConfig.whmcs.productIds.vpsStarter),
                  external: true,
                },
              },
              {
                name: "Pro",
                description: "For teams shipping continuously.",
                price: "Rp 150.000/mo",
                badge: "Recommended",
                highlight: true,
                features: [
                  "2 vCPU",
                  "4 GB RAM",
                  "50 GB NVMe",
                  "2 TB bandwidth",
                  "Priority support routing",
                ],
                cta: {
                  label: "Order Pro",
                  href: whmcsAddToCartUrl(siteConfig.whmcs.productIds.vpsPro),
                  external: true,
                },
              },
              {
                name: "Enterprise",
                description: "For production systems that must stay calm.",
                price: "Rp 300.000/mo",
                features: [
                  "4 vCPU",
                  "8 GB RAM",
                  "100 GB NVMe",
                  "4 TB bandwidth",
                  "Upgrade path & consulting",
                ],
                cta: {
                  label: "Order Enterprise",
                  href: whmcsAddToCartUrl(siteConfig.whmcs.productIds.vpsEnterprise),
                  external: true,
                },
              },
            ]}
          />
        </Container>
      </section>
    </div>
  );
}
