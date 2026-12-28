import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import Motion from "@/components/Motion";
import ChatWidget from "@/components/ChatWidget";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const title = "Manish AI — WhatsApp AI Assistant for Indian Businesses";
const description =
  "An AI assistant on your WhatsApp number that answers customers in seconds, 24 x 7, in Hindi, English and Hinglish. Captures leads, takes orders and bookings, and follows up. Setup ₹15,000, from ₹1,999 a month.";

export const metadata: Metadata = {
  metadataBase: new URL("https://manishai.xyz"),
  title,
  description,
  keywords: [
    "WhatsApp AI assistant India",
    "WhatsApp chatbot for business",
    "Hinglish AI chatbot",
    "WhatsApp AI assistant",
    "lead qualification",
    "appointment booking automation",
    "business automation",
  ],
  openGraph: {
    title,
    description,
    url: "https://manishai.xyz",
    siteName: "Manish AI",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${body.variable} ${display.variable}`}>
      <body className="font-sans antialiased bg-background text-primary">
        <Motion>
          {children}
          <ChatWidget />
        </Motion>
        <Analytics />
      </body>
    </html>
  );
}