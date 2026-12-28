import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { WHATSAPP_NUMBER } from "@/lib/contact";

const questionLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Manish, I have a question.")}`;

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container-content grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="h-section">Questions? Answered.</h2>
          <p className="lead">The things business owners usually ask us first.</p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[20px] border border-border bg-surface px-5 open:border-accent">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="container-content mt-12">
        <div className="rounded-[28px] border border-border bg-surface p-8 text-center shadow-[0_24px_60px_-30px_rgba(20,23,31,0.3)]">
          <h3 className="text-2xl">Still have a question?</h3>
          <p className="mt-2 text-sm text-secondary">Ask Manish directly. Mon–Sat, 10 am–7 pm.</p>
          <a href={questionLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-5">
            Ask us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}