import Image from "next/image";
import { navLinks } from "@/lib/data";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="border-t border-border pb-24 pt-10">
      <div className="container-content">
        <a href="/">
          <Image src="/logo.png" alt="ManishAI home" width={60} height={60} />
        </a>

        <ul className="mt-6 grid grid-cols-2 gap-x-4 md:flex md:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block py-2 text-sm">{link.label}</a>
            </li>
          ))}
          <li>
            <a href="/privacy" className="block py-2 text-sm">Privacy</a>
          </li>
        </ul>

        <div className="mt-6 border-t border-border pt-6 text-sm text-secondary">
          <a href={`mailto:${EMAIL}`} className="block py-1">{EMAIL}</a>
          <a href={`tel:+${WHATSAPP_NUMBER}`} className="block py-1">{PHONE_DISPLAY}</a>
          <p className="py-1">© {new Date().getFullYear()} Manish AI, Bhopal</p>
        </div>
      </div>
    </footer>
  );
}