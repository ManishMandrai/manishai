import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const title = "ManishAI | Websites and AI Assistants for Indian Businesses";
const description =
  "Websites and WhatsApp AI assistants for local businesses in India, from Madhya Pradesh. Websites from ₹5,999.";

export const metadata: Metadata = {
  metadataBase: new URL("https://manishai.xyz"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://manishai.xyz",
    siteName: "ManishAI",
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
          <Navbar />
          {children}
          <Footer />
          <ChatWidget />
        </Motion>
        <Analytics />
      </body>
    </html>
  );
}