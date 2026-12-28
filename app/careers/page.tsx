import type { Metadata } from "next";
import { Bot, Globe, MessageCircle, Mail } from "lucide-react";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Careers | ManishAI",
  description: "No open roles right now. Send your resume for future openings at ManishAI.",
};

const areas = [
  { icon: Globe, title: "Websites", text: "Fast, clear sites for local businesses that work well on a phone." },
  { icon: Bot, title: "AI auto-reply", text: "WhatsApp replies in Hindi, English and Hinglish that stick to the facts." },
  { icon: MessageCircle, title: "Customer support", text: "Helping business owners set up and feel confident using what we build." },
];

const values = [
  { title: "Honesty first", text: "We say what we can deliver, and when something won't help." },
  { title: "Simple wins", text: "A shop owner should understand it without a manual." },
  { title: "Own your work", text: "Small team, so what you build reaches real customers." },
];

const apply = [
  "Your resume",
  "A link to something you've made or done",
  "A few lines on what you'd like to work on",
];

const mailLink = `mailto:${EMAIL}?subject=${encodeURIComponent("Resume for future openings")}`;

export default function CareersPage() {
  return (
    <main className="min-h-screen">
      <header className="bg-accent pb-16 pt-32 text-white md:pb-24 md:pt-44">
        <div className="container-content">
          <h1 className="max-w-3xl text-4xl leading-[1.05] md:text-6xl">
            Help local businesses answer every customer.
          </h1>
          <p className="mt-5 max-w-prose text-lg text-white/80">
            We are not hiring right now. If this work interests you, introduce yourself for future openings.
          </p>
          <a
            href={mailLink}
            className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-semibold text-accent"
          >
            <Mail aria-hidden="true" className="h-5 w-5" />
            Send your resume
          </a>
        </div>
      </header>

      <section className="container-content py-16 md:py-24">
        <h2 className="h-section">What we work on</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {areas.map((area) => (
            <div key={area.title} className="rounded-[28px] border border-border bg-surface p-6">
              <area.icon aria-hidden="true" className="h-7 w-7 text-accent" />
              <h3 className="mt-6 text-xl">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{area.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface py-16 md:py-24">
        <div className="container-content grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="h-section">How we like to work</h2>
          <dl className="divide-y divide-border">
            {values.map((value) => (
              <div key={value.title} className="py-5 first:pt-0">
                <dt className="font-display text-xl font-bold">{value.title}</dt>
                <dd className="mt-1 text-secondary">{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-content py-16 md:py-24">
        <div className="rounded-[28px] bg-primary p-8 text-white md:p-12">
          <h2 className="h-section">What to send</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-white/80">
            {apply.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8">
            Email it to{" "}
            <a href={mailLink} className="font-semibold underline underline-offset-4">{EMAIL}</a>
          </p>
        </div>
      </section>
    </main>
  );
}