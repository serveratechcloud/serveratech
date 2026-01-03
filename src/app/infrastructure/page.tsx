import type { Metadata } from "next";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Infrastructure & Technology",
  description:
    "How ServeratechCloud operates: hardware philosophy, Proxmox clusters, isolation, security layers, and backups.",
  alternates: {
    canonical: "/infrastructure",
  },
};

export default function InfrastructurePage() {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Infrastructure"
            title="Designed to calm fear"
            description="This is the part most providers hide behind marketing. We don’t. Here is how the system is built, and why it stays quiet when others become noisy."
          />
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="space-y-8">
                <div className="rounded-3xl border border-border bg-card p-6">
                  <div className="text-sm font-semibold">Server hardware philosophy</div>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    Stable infrastructure starts with predictable hardware. We prioritize
                    balanced CPU/RAM, fast NVMe storage, and clean airflow.
                    Overcommitment is not a strategy — it’s a liability.
                  </p>
                </div>

                <div className="rounded-3xl border border-border bg-card p-6">
                  <div className="text-sm font-semibold">Proxmox cluster logic</div>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    VPS nodes are operated as a virtualization-first platform.
                    Proxmox VE enables KVM isolation and a structured path for
                    scaling capacity.
                  </p>
                </div>

                <div className="rounded-3xl border border-border bg-card p-6">
                  <div className="text-sm font-semibold">Resource isolation</div>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    We design for the reality that neighbors exist. Isolation means
                    your VPS doesn’t inherit chaos from someone else.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-muted p-6">
                <div className="text-sm font-semibold">Security layers</div>
                <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
                  {[
                    "Access control and sane defaults",
                    "Network segmentation mindset",
                    "Patch discipline and routine checks",
                    "Audit-first incident response",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-border bg-card p-4"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-6 border-t border-border pt-6">
                  <div className="text-sm font-semibold">Backups & monitoring</div>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    Backups are treated as operational routines, not checkboxes.
                    Monitoring exists to catch drift before it becomes downtime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
