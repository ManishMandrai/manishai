import { Mail } from "lucide-react";
import { EMAIL } from "@/lib/contact";

type Section = { title: string; text: string[] };

const toId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function LegalPage({
  title,
  intro,
  summary,
  sections,
}: {
  title: string;
  intro: string;
  summary: string[];
  sections: Section[];
}) {
  return (
    <main>
      <header className="bg-accent pb-12 pt-28 text-white md:pb-16 md:pt-36">
        <div className="container-content">
          <h1 className="text-4xl md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-prose text-lg text-white/80">{intro}</p>
          <p className="mt-4 text-sm text-white/70">Last updated 28 December 2026</p>
        </div>
      </header>

      <div className="container-content py-10 md:py-16">
        <ul className="grid gap-3 md:grid-cols-3">
          {summary.map((point) => (
            <li key={point} className="rounded-[20px] border border-accent bg-surface p-5 font-semibold">
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="self-start lg:sticky lg:top-24">
            <details className="rounded-[20px] border border-border bg-surface px-5 lg:hidden">
              <summary className="cursor-pointer py-6 font-semibold">On this page</summary>
              <ul className="pb-3">
                {sections.map((s) => (
                  <li key={s.title}>
                    <a href={`#${toId(s.title)}`} className="block py-2 text-sm">{s.title}</a>
                  </li>
                ))}
              </ul>
            </details>
            <ul className="hidden lg:block">
              {sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${toId(s.title)}`} className="block py-1.5 text-sm text-secondary hover:text-accent">{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="divide-y divide-border">
            {sections.map((s, i) => (
              <section key={s.title} id={toId(s.title)} className="scroll-mt-24 py-7 first:pt-0">
                <h2 className="text-xl">{i + 1}. {s.title}</h2>
                {s.text.map((t) => (
                  <p key={t} className="mt-3 max-w-prose leading-relaxed text-secondary">{t}</p>
                ))}
              </section>
            ))}
          </article>
        </div>

        <div className="mt-10 rounded-[28px] bg-primary p-8 text-white">
          <h2 className="text-2xl">Questions about this page?</h2>
          <a href={`mailto:${EMAIL}`} className="mt-5 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-semibold text-primary">
            <Mail aria-hidden="true" className="h-5 w-5" />
            {EMAIL}
          </a>
        </div>
      </div>
    </main>
  );
}