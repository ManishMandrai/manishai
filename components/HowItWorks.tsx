import { Check } from "lucide-react";
import { steps, needs, afterLaunch, whatsappNote } from "@/lib/data";

export default function HowItWorks() {
  const details = [
    { title: "What we need from you", items: needs },
    { title: afterLaunch.title, items: afterLaunch.bullets },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <div className="container-content">
        <div className="text-center">
          <h2 className="h-section">Live in four easy steps</h2>
          <p className="lead mx-auto">You share the details. We do the work. Auto-reply takes about 7 working days.</p>
        </div>

        <ol className="mt-10 grid gap-3 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.title} className="flex gap-4 rounded-[20px] border border-border bg-surface p-5 lg:flex-col">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10">
                <step.icon aria-hidden="true" className="h-5 w-5 text-accent" />
              </span>
              <div>
                <p className="text-xs font-semibold text-accent">{step.when}</p>
                <h3 className="mt-1 text-lg">{step.title}</h3>
                <p className="mt-1 text-sm text-secondary">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {details.map((detail) => (
            <div key={detail.title} className="rounded-[20px] border border-border bg-surface p-5">
              <h3 className="text-lg">{detail.title}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {detail.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-xs text-secondary">{whatsappNote}</p>
      </div>
    </section>
  );
}