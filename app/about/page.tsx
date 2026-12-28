import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DEMO_LINK } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About Manish | ManishAI, Bhopal",
  description: "Meet Manish, who builds websites and WhatsApp AI assistants for local businesses.",
};

const builds = [
  { title: "Websites", text: "Made for phones first, so your customer can call, message or book in one tap.", href: "/#services" },
  { title: "AI assistants", text: "Replies on WhatsApp in Hindi, English and Hinglish, using your prices and timings.", href: "/#assistant" },
];

const steps = [
  { title: "You message me", text: "Tell me what your business does and what customers usually ask." },
  { title: "I show you a demo", text: "You see how it could look for your business before paying." },
  { title: "You decide", text: "If it isn't useful for you, say no. That's fine." },
];

const promises = [
  "Plain language, no technical talk",
  "Price agreed before work starts",
  "Honest timelines",
  "I'll tell you if it won't help your business",
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      <header className="bg-accent pt-24 text-white md:pt-32">
        <div className="container-content md:grid md:grid-cols-2 md:items-end md:gap-12">
          <div className="pb-8 md:pb-16">
            <p className="text-white/80">Manish, founder of ManishAI, Bhopal</p>
            <h1 className="mt-3 text-4xl leading-[1.05] md:text-6xl">
              You talk to the person who builds it.
            </h1>
          </div>
          <Image
            src="/manish.png"
            alt="Manish, founder of ManishAI"
            width={420}
            height={525}
            priority
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t object-cover object-top"
          />
        </div>
      </header>

      <section className="container-content py-12 md:py-20">
        <p className="max-w-3xl font-display text-2xl leading-snug md:text-4xl">
          Customers message at any hour. A slow reply can send them to someone else. I started ManishAI to fix that for local businesses.
        </p>
      </section>

      <section className="section">
        <div className="container-content">
          <h2 className="h-section">What I build</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {builds.map((item) => (
              <a key={item.title} href={item.href} className="block py-6">
                <h3 className="text-xl text-accent">{item.title} →</h3>
                <p className="mt-2 max-w-prose text-secondary">{item.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-12 text-white md:py-20">
        <div className="container-content">
          <h2 className="h-section">Working with me</h2>
          <ol className="mt-8 border-l-2 border-white/30">
            {steps.map((step) => (
              <li key={step.title} className="pb-8 pl-5 last:pb-0">
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 max-w-prose text-white/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container-content">
          <h2 className="h-section">What you can expect</h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {promises.map((promise) => (
              <li key={promise} className="py-4">{promise}</li>
            ))}
          </ul>
          <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            Get a free demo
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}