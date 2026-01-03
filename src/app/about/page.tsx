import type { Metadata } from "next";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description:
    "ServeratechCloud is built by engineers obsessed with stability, designed for scale, and quietly powerful.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-16">
          <SectionHeading
            eyebrow="About ServeratechCloud"
            title="Built by engineers. Obsessed with stability."
            description="We operate real infrastructure — WHM, WHMCS automation, and Proxmox VE virtualization — because trust is built on systems that work at 3 AM."
          />
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="space-y-6 text-sm leading-7 text-muted-foreground">
                <p>
                  ServeratechCloud exists to be silent, strong, and always awake —
                  the invisible foundation beneath websites, applications, and
                  dreams.
                </p>
                <p>
                  We design hosting like operations, not like ads. Clear provisioning.
                  Measured upgrades. Calm incident response. And documentation that
                  respects your time.
                </p>
                <p>
                  If you are building something that matters, you deserve a platform
                  that does not demand attention.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-muted p-6">
                <div className="text-sm font-semibold">Our principles</div>
                <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
                  {[
                    "Predictability over hype",
                    "Security as routine",
                    "Support with context",
                    "Scale without chaos",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-border bg-card p-4"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
