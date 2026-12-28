import type { Metadata } from "next";
import Image from "next/image";
import { Mail } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { EMAIL, GITHUB_URL, SITE_URL, WHATSAPP_NUMBER } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About Manish | Website & WhatsApp Auto-Reply Developer in India",
  description:
    "Meet Manish, founder of ManishAI. He builds business websites and WhatsApp auto-reply for local businesses in India, working remotely from Madhya Pradesh.",
  alternates: { canonical: "/about" },
};

// Tells search engines who this page is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Manish",
  jobTitle: "Founder",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/manish.png`,
  email: EMAIL,
  sameAs: [GITHUB_URL],
  worksFor: { "@type": "Organization", name: "ManishAI", url: SITE_URL },
};

const work = [
  {
    title: "Business websites",
    text: "Phone-friendly websites for shops and service businesses, where customers can call or message in one tap.",
    href: "/#services",
  },
  {
    title: "WhatsApp auto-reply",
    text: "Replies in Hindi, English or Hinglish using your prices and timings, and hands the chat to you when unsure.",
    href: "/#pricing",
  },
];

const steps = [
  { title: "You message me", text: "Tell me about your business and what customers usually ask." },
  { title: "I show you a demo", text: "You see how it could work for you before paying." },
  { title: "You decide", text: "If it isn't useful for you, say no. That's fine." },
];

const chatLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Manish, I'd like to talk about my business.")}`;

export default function AboutPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <header className="bg-accent pb-12 pt-28 text-white md:pb-20 md:pt-36">
        <div className="container-content grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <h1 className="text-4xl leading-[1.05] md:text-6xl">You talk to the person who builds it.</h1>
          <Image
            src="/manish.png"
            alt="Manish, founder of ManishAI, working on his laptop"
            width={1402}
            height={1122}
            priority
            sizes="(min-width: 1024px) 520px, 100vw"
            className="h-auto w-full rounded-[28px]"
          />
        </div>
      </header>

      <section className="container-content py-16 md:py-24">
        <h2 className="h-section">About me</h2>
        <p className="lead">
          I&apos;m Manish, founder of ManishAI. I build websites and WhatsApp auto-reply for local businesses in India,
          working remotely from Madhya Pradesh.
        </p>
        <p className="lead">
          Customers message at any hour, and a slow reply can send them elsewhere. I started ManishAI to fix that,
          with plain language and a price agreed before work starts.
        </p>
      </section>

      <section className="border-y border-border bg-surface py-16 md:py-24">
        <div className="container-content">
          <h2 className="h-section">My work</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {work.map((item) => (
              <a key={item.title} href={item.href} className="rounded-[28px] border border-border p-6 hover:border-accent">
                <h3 className="text-2xl text-accent">{item.title}</h3>
                <p className="mt-2 text-secondary">{item.text}</p>
              </a>
            ))}
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.title} className="border-t-2 border-accent pt-4">
                <h3 className="text-lg">{step.title}</h3>
                <p className="mt-2 text-sm text-secondary">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="container-content py-16 md:py-24">
        <div className="rounded-[28px] bg-primary p-8 text-white md:p-12">
          <h2 className="h-section">Contact me</h2>
          <p className="mt-3 text-white/75">Monday to Saturday, 10 am to 7 pm.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={chatLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-whatsapp px-7 font-semibold">
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/40 px-7 font-semibold">
              <Mail aria-hidden="true" className="h-5 w-5" />
              {EMAIL}
            </a>
          </div>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 py-2 underline underline-offset-4">
            <FaGithub aria-hidden="true" className="h-5 w-5" />
            See my code on GitHub
          </a>
        </div>
      </section>
    </main>
  );
}