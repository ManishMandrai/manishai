import { faqs } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Websites from "@/components/Websites";
import Assistant from "@/components/Assistant";
import Audience from "@/components/Audience";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

// FAQ structured data for search engines, built from the same copy as the page.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navbar />
      <Hero />
      <Websites />
      <Assistant />
      <Audience />
      <Pricing />
      <HowItWorks />
      <About />
      <FAQ />
      <Footer />
    </main>
  );
}