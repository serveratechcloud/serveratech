"use client";

import * as React from "react";

import { Button } from "@/components/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export function ContactForm({ className }: { className?: string }) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    const subject = encodeURIComponent(`Inquiry from ${name || "website visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:${siteConfig.supportEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "rounded-3xl border border-border bg-card p-6",
        className
      )}
    >
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 rounded-2xl border border-border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="h-11 rounded-2xl border border-border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="you@example.com"
            required
          />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="font-medium">Message</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="min-h-[140px] resize-y rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Tell us what you’re building and what you need."
            required
          />
        </label>
        <Button size="lg" type="submit">
          Send Message
        </Button>
        <div className="text-xs text-muted-foreground">
          This form opens your email client. For technical issues, use a support ticket.
        </div>
      </div>
    </form>
  );
}
