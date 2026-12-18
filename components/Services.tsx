"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Services() {
  return (
    <section id="services" className="bg-section py-24 md:py-28">
      <div className="container-content">
        <SectionHeader
          eyebrow="What it does"
          title="A smart assistant on your existing WhatsApp number."
          subtitle="It replies with your prices, your offers and your tone, and hands the serious chats to you."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-white p-7 shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
