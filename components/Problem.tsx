"use client";

import { motion } from "framer-motion";
import { problems } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Problem() {
  return (
    <section id="problem" className="py-24 md:py-28">
      <div className="container-content">
        <SectionHeader eyebrow="Sound familiar?" title="Every slow reply is a customer lost." />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {problems.map(({ icon: Icon, text }, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-white p-7 shadow-soft"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50">
                <Icon className="h-5 w-5 text-rose-500" strokeWidth={1.75} />
              </span>
              <p className="mt-5 text-[15px] leading-relaxed text-primary">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
