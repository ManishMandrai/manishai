import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Languages, ShieldCheck } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { GITHUB_URL, WHATSAPP_NUMBER } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About Manish | ManishAI",
  description: "Meet Manish, who builds websites and WhatsApp auto-reply for local businesses.",
};

const builds = [
  { title: "Websites", text: "Made for phones first, so customers can call or message in one tap.", href: "/#services" },
  { title: "WhatsApp auto-reply", text: "Answers in Hindi, English or Hinglish, using your prices and timings.", href: "/#pricing" },
];

const steps = [
  { title: "You message me", text: "Tell me about your business and what customers usually ask." },
  { title: "I show you a demo", text: "You see how it could work for you before paying." },
  { title: "You decide", text: "If it isn't useful for you, say no. That's fine." },
];

const facts = [
  { icon: Languages, title: "Your language", text: "Talk to me in Hindi, English or Hinglish." },
  { icon: Clock, title: "Support hours", text: "Monday to Saturday, 10 am to 7 pm." },
  { icon: ShieldCheck, title: "Your data", text: "I never sell your customers' data." },
];

const chatLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Manish, I'd like to talk about my business.")}`;

export default function AboutPage() {
  return (
    <main>
      <header className="bg-accent pb-16 pt-28 text-white md:pt-36">
        <div className="container-content grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="text-4xl leading-[1.05] md:text-6xl">You talk to the person who builds it.</h1>
            <p className="mt-5 max-w-prose text-lg text-white/80">
              I&apos;m Manish. Customers message at any hour, and a slow reply can send them elsewhere. I started
              ManishAI to fix that for local businesses.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={chatLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 font-semibold text-accent">
                <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                Chat with me
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-3 underline underline-offset-4">
                <FaGithub aria-hidden="true" className="h-5 w-5" />
                GitHub
              </a>
            </div>
          </div>
          <Image
            src="/manish.png"
            alt="Manish, founder of ManishAI"
            width={420}
            height={525}
            priority
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-[28px] object-cover object-top"
          />
        </div>
      </header>

      <section className="container-content py-16 md:py-24">
        <h2 className="h-section">What I build</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {builds.map((item) => (
            <a key={item.title} href={item.href} className="rounded-[28px] border border-border bg-surface p-6 hover:border-accent">
              <h3 className="text-2xl text-accent">{item.title}</h3>
              <p className="mt-2 text-secondary">{item.text}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-primary py-16 text-white md:py-24">
        <div className="container-content">
          <h2 className="h-section">Working with me</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.title} className="border-t-2 border-white/30 pt-5">
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-content py-16 md:py-24">
        <ul className="grid gap-8 md:grid-cols-3">
          {facts.map((fact) => (
            <li key={fact.title}>
              <fact.icon aria-hidden="true" className="h-7 w-7 text-accent" />
              <h3 className="mt-4 text-lg">{fact.title}</h3>
              <p className="mt-1 text-sm text-secondary">{fact.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}