"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { examples, outcomes } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function SeeItWork() {
  return (
    <section id="see-it-work" className="bg-section py-24 md:py-28">
      <div className="container-content">
        <SectionHeader
          eyebrow="See it work"
          title="Same assistant. Trained on your business."
          subtitle="Whatever you sell, the customer gets a quick answer and your team gets a ready summary."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {examples.map(({ icon: Icon, business, customer, result }, i) => (
            <motion.div
              key={business}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-2xl border border-border bg-white p-7 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
                </span>
                <h3 className="text-base font-semibold text-primary">{business}</h3>
              </div>

              <div className="mt-6 flex justify-end">
                <p className="max-w-[90%] rounded-2xl rounded-tr-sm bg-accent px-4 py-2.5 text-[13px] leading-relaxed text-white">
                  {customer}
                </p>
              </div>

              <div className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-primary">
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                <p className="rounded-2xl rounded-tl-sm bg-section px-4 py-2.5">{result}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map(({ title, text }) => (
            <li key={title} className="flex items-start gap-3 rounded-2xl border border-border bg-white p-5 shadow-soft">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
              </span>
              <div>
                <p className="text-sm font-semibold text-primary">{title}</p>
                <p className="mt-0.5 text-sm text-secondary">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
