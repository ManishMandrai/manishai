import { faqs } from "@/lib/data";
import { DEMO_LINK } from "@/lib/contact";

export default function FAQ() {
  return (
    <section id="faq" className="section">
      <div className="container-content">
        <h2 className="h-section">Common questions</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary className="cursor-pointer py-4 font-semibold">{faq.question}</summary>
              <p className="max-w-prose pb-4 text-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>

        <h3 className="mt-10 text-xl">Still have a question?</h3>
        <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-4">
          Ask us on WhatsApp
        </a>
      </div>
    </section>
  );
}