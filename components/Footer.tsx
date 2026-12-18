import { navLinks } from "@/lib/data";
import Image from "next/image";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER } from "@/lib/contact";


export default function Footer() {
    return (
        <footer className="border-t border-border py-10">
            <div className="container-content flex flex-col items-center justify-between gap-6 md:flex-row">
                <a href="#" className="flex items-center gap-2">
                    <Image
                        src="/logo.png"
                        alt="ManishAI logo"
                        width={60}
                        height={60}
                        priority
                    />
                    {/* <span className="text-[15px] font-semibold tracking-tight text-primary">
                   ManishAI
                 </span> */}
                </a>

                <ul className="flex flex-wrap items-center justify-center gap-6">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-sm text-secondary transition-colors hover:text-primary"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <p className="text-center text-xs leading-relaxed text-secondary md:text-right">
                    <a href={`mailto:${EMAIL}`} className="hover:text-primary">{EMAIL}</a> ·{" "}
                    <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-primary">{PHONE_DISPLAY}</a>
                    <br />
                    © {new Date().getFullYear()} Manish AI ·{" "}
                    <a href="/privacy" className="hover:text-primary">Privacy</a>
                </p>
            </div>
        </footer>
    );
}