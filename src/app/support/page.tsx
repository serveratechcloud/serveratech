import type { Metadata } from "next";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/button";
import { siteConfig, whmcsUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support & Knowledge Base",
  description:
    "Support tickets, documentation, and FAQ — written in a human tone with engineer-level clarity.",
  alternates: {
    canonical: "/support",
  },
};

export default function SupportPage() {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Support"
            title="Help that feels human — and exact"
            description="We prefer calm, structured support. Clear tickets. Clear steps. Clear outcomes."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a href={whmcsUrl(siteConfig.whmcs.submitTicketPath)}>
              <Button className="w-full" size="lg">
                Open a Support Ticket
              </Button>
            </a>
            <a href={whmcsUrl(siteConfig.whmcs.knowledgeBasePath)}>
              <Button className="w-full" size="lg" variant="outline">
                Knowledge Base
              </Button>
            </a>
            <a href={whmcsUrl(siteConfig.whmcs.clientAreaPath)}>
              <Button className="w-full" size="lg" variant="outline">
                Client Area
              </Button>
            </a>
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-muted p-6">
            <div className="text-sm font-semibold">Before you send a ticket</div>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li>Include domain/service ID (if you have one).</li>
              <li>Share error messages and timestamps.</li>
              <li>Tell us what changed right before the issue.</li>
            </ul>
          </div>
        </Container>
      </section>
    </div>
  );
}
