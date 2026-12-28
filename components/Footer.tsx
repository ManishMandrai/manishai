import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { EMAIL, WHATSAPP_NUMBER } from "@/lib/contact";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Pricing", href: "/#pricing" },
      { label: "How it works", href: "/#how-it-works" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

const chatLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Manish, I'd like to talk about my business.")}`;

export default function Footer() {
  return (
    <footer className="bg-primary pb-12 pt-12 text-white">
      <div className="container-content">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[2fr_1fr_1fr_1.4fr]">
          <div className="col-span-2 lg:col-span-1">
            <a href="/" className="inline-flex items-center gap-2">
              <Image src="/logo.png" alt="" width={44} height={44} className="rounded-full bg-white p-1" />
              <span className="font-display text-xl font-bold">ManishAI</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Websites and WhatsApp auto-reply for local businesses in India. Simple prices, and you talk to the person who builds it.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-base">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="block py-2 text-sm text-white/70 hover:text-white">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-base">Contact</h2>
            <a href={`mailto:${EMAIL}`} className="mt-3 block py-2 text-sm text-white/70 hover:text-white">{EMAIL}</a>
            <p className="py-2 text-sm text-white/70">Working remotely from Madhya Pradesh, India</p>
            <a
              href={chatLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-xs text-white/60">
          © {new Date().getFullYear()} ManishAI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}