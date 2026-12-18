"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Info } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { offer, monthlyIncludes, pricingFinePrint, promises } from "@/lib/pricing";
import { DEMO_LINK } from "@/lib/contact";
import SectionHeader from "./SectionHeader";

export default function Pricing() {
  return (
    <section id="pricing" className="relative isolate overflow-hidden bg-primary py-24 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 0%, rgba(37,99,235,0.30), transparent), radial-gradient(ellipse 40% 40% at 92% 100%, rgba(124,58,237,0.24), transparent)",
        }}
      />

      <div className="container-content">
        <SectionHeader
          tone="dark"
          eyebrow="Investment"
          title="One setup. One small monthly fee."
          subtitle="No hidden charges. WhatsApp message costs go straight to Meta at actual cost."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8 text-white backdrop-blur"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/55">One-time setup</p>
            <p className="mt-5 text-5xl font-bold tracking-tight">{offer.setup}</p>
            <p className="mt-2 text-sm text-white/65">{offer.setupNote}</p>
            <p className="mt-6 text-sm leading-relaxed text-white/80">
              We build your assistant, set its tone, and get your WhatsApp approved by Meta.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative flex flex-col rounded-2xl bg-white p-8 text-primary shadow-lift ring-1 ring-white/30 lg:-my-4 lg:py-12"
          >
            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-accent to-[#7C3AED] px-3.5 py-1 text-xs font-semibold text-white shadow-card">
              Founding price
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">Monthly</p>
            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tight">{offer.monthly}</span>
              <span className="text-sm text-secondary">/ month</span>
            </div>
            <p className="mt-2 text-sm text-secondary">{offer.monthlyNote} Regular {offer.regularMonthly}.</p>

            <div className="my-6 h-px bg-border" />

            <ul className="space-y-3">
              {monthlyIncludes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                    <Check className="h-2.5 w-2.5 text-emerald-600" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={DEMO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1f2937]"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
              Start on WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8 text-white backdrop-blur"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/55">WhatsApp charges</p>
            <p className="mt-5 text-4xl font-bold tracking-tight">{offer.whatsapp}</p>
            <p className="mt-2 text-sm text-white/65">{offer.whatsappNote}</p>
            <p className="mt-6 text-sm leading-relaxed text-white/80">
              Meta gives the first 1,000 service replies each month free.
            </p>
          </motion.div>
        </div>

        <p className="mx-auto mt-10 flex max-w-2xl items-start gap-2.5 text-sm leading-relaxed text-white/60">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
          {pricingFinePrint}
        </p>

        <div className="mt-16">
          <div className="flex items-center justify-center gap-2 text-white">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h3 className="text-lg font-semibold">Our promise</h3>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {promises.map(({ title, text }) => (
              <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={2.5} />
                  {title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
