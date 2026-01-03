import Link from "next/link";

import { Hero } from "@/components/hero";
import { Button } from "@/components/button";
import { Card, CardContent, CardHeader } from "@/components/card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig, whmcsUrl } from "@/lib/site";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="border-y border-border bg-muted">
        <Container className="py-12">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { title: "NVMe SSD", desc: "Fast I/O for real applications." },
              { title: "Proxmox-powered VPS", desc: "KVM virtualization with clean isolation." },
              { title: "99.9% uptime", desc: "A promise measured in quiet nights." },
              { title: "Security layers", desc: "Practical controls, not theater." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-5">
                <div className="text-sm font-semibold">{f.title}</div>
                <div className="mt-2 text-sm text-muted-foreground">{f.desc}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <SectionHeading
            eyebrow="Products"
            title="Built for the workloads you can’t afford to lose"
            description="From web hosting to Proxmox VPS and custom infrastructure, ServeratechCloud is designed to feel like an extension of your own engineering team."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Card>
              <CardHeader className="space-y-2">
                <div className="text-sm font-semibold">Web Hosting</div>
                <div className="text-sm text-muted-foreground">
                  cPanel-based hosting with LiteSpeed, SSL, and backups.
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/hosting">
                  <Button className="w-full" variant="outline">
                    View Hosting
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-accent/50">
              <CardHeader className="space-y-2">
                <div className="text-sm font-semibold">VPS Cloud</div>
                <div className="text-sm text-muted-foreground">
                  Proxmox VE virtualization, NVMe storage, predictable performance.
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/vps-cloud">
                  <Button className="w-full">View VPS Plans</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-2">
                <div className="text-sm font-semibold">Custom Infrastructure</div>
                <div className="text-sm text-muted-foreground">
                  When you need something specific — we build calmly and correctly.
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/contact">
                  <Button className="w-full" variant="outline">
                    Talk to an Engineer
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      <section className="border-t border-border">
        <Container className="py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Trust"
                title="Hosting is not a product — it is a promise"
                description="Our platform is operated with WHM, WHMCS automation, and Proxmox VE clusters. Your billing, provisioning, and support live in the same system that runs the infrastructure."
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whmcsUrl(siteConfig.whmcs.clientAreaPath)}>
                  <Button size="lg">Client Area</Button>
                </a>
                <Link href="/infrastructure">
                  <Button size="lg" variant="outline">
                    Infrastructure & Technology
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-muted p-6">
                <div className="text-sm font-semibold">Always-on operations</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Monitoring, backups, and security practices built into daily routines.
                </div>
                <div className="mt-6 grid gap-3 text-sm text-muted-foreground">
                  <div className="rounded-2xl border border-border bg-card p-4">
                    Predictable performance with resource isolation.
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-4">
                    Clear provisioning and billing through WHMCS.
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-4">
                    Security layers designed for real threats.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
