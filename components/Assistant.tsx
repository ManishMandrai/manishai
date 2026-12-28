"use client";

import { assistant } from "@/lib/assistant";
import { openChat } from "@/lib/contact";

export default function Assistant() {
  return (
    <section id="assistant" className="bg-primary py-12 text-white md:py-20">
      <div className="container-content">
        <h2 className="h-section">{assistant.title}</h2>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-white/80">{assistant.text}</p>

        <ul className="mt-8 divide-y divide-white/20 border-y border-white/20">
          {assistant.does.map((item) => (
            <li key={item} className="py-4">{item}</li>
          ))}
        </ul>

        <h3 className="mt-10 text-xl">Try it now. Tap a question.</h3>
        <div className="mt-4 flex flex-col items-end gap-2 md:items-start">
          {assistant.questions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => openChat(question)}
              className="min-h-[48px] max-w-[90%] rounded bg-accent px-4 py-3 text-left text-sm font-semibold"
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}