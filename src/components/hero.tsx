"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { siteConfig, whmcsUrl } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/25 via-transparent to-accent/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <Container className="relative py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid items-center gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Built on WHM, WHMCS, and Proxmox VE
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Infrastructure that stays awake
              <span className="text-muted-foreground"> — quietly.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              Your application speaks. Our servers listen — without sleep, without
              fear. Premium web hosting and Proxmox-powered VPS, designed for real
              workloads and engineered for calm.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={whmcsUrl(siteConfig.whmcs.cartPath)}>
                <Button size="lg">Get Started</Button>
              </a>
              <Link href="/vps-cloud">
                <Button size="lg" variant="outline">
                  View VPS Plans
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <div className="text-sm font-semibold">NVMe</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Low-latency storage
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold">Proxmox</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  KVM virtualization
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold">99.9%</div>
                <div className="mt-1 text-xs text-muted-foreground">Uptime target</div>
              </div>
              <div>
                <div className="text-sm font-semibold">Security</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Layered controls
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="text-sm font-semibold">Live readiness</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Designed to feel like your data center: controlled, monitored,
                and predictable.
              </div>
              <div className="mt-6 grid gap-3">
                {[
                  "cPanel + WHM-managed hosting",
                  "WHMCS automation and billing",
                  "Proxmox VE VPS clusters",
                  "Backups & monitoring routines",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-border bg-muted px-4 py-3 text-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
