"use client";

import { useState } from "react";
import { Building2, Check, GraduationCap, Scissors } from "lucide-react";
import { websites } from "@/lib/websites";
import { DEMO_LINK } from "@/lib/contact";

const icons = [Scissors, GraduationCap, Building2]; // same order as websites.samples

export default function Websites() {
  const [active, setActive] = useState(0);
  const site = websites.samples[active];
  const Icon = icons[active];

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container-content grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="h-section">{websites.title}</h2>
          <p className="lead">{websites.text}</p>

          <ul className="mt-8 space-y-3">
            {websites.includes.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>

          <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 hidden lg:inline-flex">
            Get a free website demo
          </a>
        </div>

        <div>
          <div role="group" aria-label="Choose a sample" className="mx-auto flex max-w-[360px] rounded-full border border-border bg-surface p-1">
            {websites.samples.map((item, i) => (
              <button
                key={item.type}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`min-h-[44px] flex-1 whitespace-nowrap rounded-full text-sm font-semibold transition-colors ${
                  i === active ? "bg-primary text-white" : "text-secondary hover:text-primary"
                }`}
              >
                {item.type}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-5 max-w-[360px] rounded-[28px] border border-border bg-surface p-6 shadow-[0_24px_60px_-30px_rgba(20,23,31,0.3)]">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{site.name}</p>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
              </span>
            </div>

            <p className="mt-8 min-h-[4.5rem] font-display text-3xl font-bold leading-tight">{site.headline}</p>

            <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
              {site.rows.map(([label, value]) => (
                <div key={label} className="flex justify-between py-3.5">
                  <dt className="text-secondary">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 rounded-full bg-accent py-3.5 text-center text-sm font-semibold text-white">{site.action}</p>
          </div>

          <p className="mt-3 text-center text-sm text-secondary">Sample design, not a real business</p>
          <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 lg:hidden">
            Get a free website demo
          </a>
        </div>
      </div>
    </section>
  );
}