"use client";

import { useState } from "react";
import Image from "next/image";
import { navLinks } from "@/lib/data";
import { DEMO_LINK } from "@/lib/contact";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <nav className="container-content flex h-16 items-center justify-between">
        <a href="/" onClick={close}>
          <Image src="/logo.png" alt="ManishAI home" width={48} height={48} priority />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-secondary hover:text-primary">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary hidden lg:inline-flex">
          Get a free demo
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="min-h-[44px] rounded border border-border px-4 text-sm font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <ul className="container-content divide-y divide-border">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close} className="block py-4 text-base">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-content py-4">
            <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" onClick={close} className="btn-primary">
              Get a free demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}