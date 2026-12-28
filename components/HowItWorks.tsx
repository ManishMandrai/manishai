import { steps, needs, afterLaunch, whatsappNote } from "@/lib/data";

export default function HowItWorks() {
  const details = [
    { title: "What we need from you", items: needs },
    { title: afterLaunch.title, items: afterLaunch.bullets },
  ];

  return (
    <section id="how-it-works" className="section">
      <div className="container-content">
        <h2 className="h-section">How it works</h2>
        <p className="lead">Your assistant can be live in about 7 working days.</p>

        <ol className="mt-8 border-l-2 border-accent">
          {steps.map((step) => (
            <li key={step.title} className="pb-8 pl-5 last:pb-0">
              <p className="text-sm font-semibold text-accent">{step.when}</p>
              <h3 className="mt-1 text-xl">{step.title}</h3>
              <p className="mt-2 max-w-prose text-secondary">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 divide-y divide-border border-y border-border">
          {details.map((detail) => (
            <details key={detail.title}>
              <summary className="cursor-pointer py-4 font-semibold">{detail.title}</summary>
              <ul className="list-disc space-y-2 pb-4 pl-5 text-secondary">
                {detail.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <p className="mt-4 max-w-prose text-sm text-secondary">{whatsappNote}</p>
      </div>
    </section>
  );
}