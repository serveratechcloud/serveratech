import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig, whmcsUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ServeratechCloud for sales, custom infrastructure, or technical questions.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Contact"
            title="Talk to an engineer"
            description="If you need a platform that stays calm under load, tell us what you’re building."
          />
        </Container>
      </section>

      <section>
        <Container className="py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-muted p-6">
                <div className="text-sm font-semibold">Support</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  For active services, the fastest path is a ticket.
                </div>
                <div className="mt-4 text-sm">
                  <a
                    className="font-medium text-foreground underline underline-offset-4"
                    href={whmcsUrl(siteConfig.whmcs.submitTicketPath)}
                  >
                    Open a Support Ticket
                  </a>
                </div>
                <div className="mt-6 border-t border-border pt-6">
                  <div className="text-sm font-semibold">Email</div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {siteConfig.supportEmail}
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
