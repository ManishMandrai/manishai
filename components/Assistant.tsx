"use client";

import { ArrowUpRight, CalendarCheck, IndianRupee, UserCheck, Users } from "lucide-react";
import { assistant } from "@/lib/assistant";
import { openChat } from "@/lib/contact";

const icons = [IndianRupee, CalendarCheck, Users, UserCheck]; // same order as assistant.does

export default function Assistant() {
  return (
    <section id="assistant" className="py-16 md:py-24">
      <div className="container-content grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="h-section">{assistant.title}</h2>
          <p className="lead">{assistant.text}</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {assistant.does.map((item, i) => {
              const Icon = icons[i];
              return (
                <li key={item} className="flex items-center gap-3 rounded-[20px] border border-border bg-surface p-4 sm:flex-col sm:items-start">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
                  </span>
                  <span className="text-sm font-semibold">{item}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[420px] rounded-[28px] border border-border bg-surface p-6 shadow-[0_24px_60px_-30px_rgba(20,23,31,0.3)]">
          <h3 className="text-xl">Try it now</h3>
          <p className="mt-1 text-sm text-secondary">Tap a question and see it reply.</p>

          <div className="mt-5 space-y-2">
            {assistant.questions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => openChat(question)}
                className="flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[16px] border border-border px-4 py-3 text-left text-sm font-semibold transition-colors hover:border-accent hover:bg-accent/10"
              >
                {question}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}