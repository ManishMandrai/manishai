"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER, PHONE_DISPLAY } from "@/lib/contact";


const mainLinks = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
];
const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const chatLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Manish, I'd like to talk about my business.")}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // While the menu is open: stop the page scrolling, and close on Escape or a wide screen.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const bar = "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300";

  return (
    <header className={`fixed inset-x-0 top-0 px-3 pt-2 ${open ? "z-[70]" : "z-50"}`}>
      <nav
        aria-label="Main"
        className="relative z-10 mx-auto flex h-14 max-w-content items-center justify-between rounded-full border border-border bg-surface pl-3 pr-2 shadow-[0_10px_30px_-18px_rgba(20,23,31,0.45)]"
      >
        <a href="/" onClick={close} className="flex items-center gap-2">
          <Image src="/logo.png" alt="" width={40} height={40} priority />
          <span className="font-display text-lg font-bold">ManishAI</span>
        </a>

        <div className="hidden items-center lg:flex">
          {mainLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="rounded-full px-3 py-2 text-sm font-medium hover:bg-background aria-[current=page]:bg-accent/10 aria-[current=page]:text-accent"
            >
              {link.label}
            </a>
          ))}
          <span aria-hidden="true" className="mx-2 h-4 w-px bg-border" />
          {legalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="rounded-full px-2 py-2 text-sm text-secondary hover:text-primary aria-[current=page]:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={chatLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-10 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white lg:flex"
        >
          <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
          Chat with us
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white lg:hidden"
        >
          <span aria-hidden="true" className="relative block h-3.5 w-5">
            <span className={`${bar} ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`${bar} top-1.5 ${open ? "opacity-0" : ""}`} />
            <span className={`${bar} ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {/* Mobile menu: full screen, grows out of the menu button */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 h-[100dvh] overflow-y-auto bg-accent px-5 pb-6 pt-24 text-white transition-all duration-500 lg:hidden ${
          open ? "visible [clip-path:circle(150%_at_calc(100%-42px)_36px)]" : "invisible [clip-path:circle(0%_at_calc(100%-42px)_36px)]"
        }`}
      >
        <div className="flex min-h-full flex-col">
          <ul>
            {mainLinks.map((link) => (
              <li key={link.href} className="border-b border-white/20">
                <a href={link.href} onClick={close} className="flex items-center justify-between py-4 font-display text-3xl font-bold">
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="h-6 w-6 opacity-70" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex gap-6 text-sm">
            {legalLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={close} className="py-3 underline underline-offset-4">
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-auto grid gap-3 pt-6">
            <a
              href={chatLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white font-semibold text-accent"
            >
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
              Chat with us
            </a>
            {/* <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              onClick={close}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/50 font-semibold"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              Call {PHONE_DISPLAY}
            </a> */}
          </div>
        </div>
      </div>
    </header>
  );
}