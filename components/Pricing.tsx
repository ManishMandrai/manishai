import { Check } from "lucide-react";
import { plans, offer, monthlyIncludes, pricingFinePrint } from "@/lib/pricing";
import { WHATSAPP_NUMBER } from "@/lib/contact";

const payment = [
  { title: "Demo first", text: "See it for your business before you pay." },
  { title: "Set-up in two parts", text: "50% to start, 50% before launch." },
  { title: "Monthly, only for auto-reply", text: "Paid in advance. Stop with 30 days' notice." },
];

const demoLink = (plan: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Manish, I'd like a free demo for: ${plan}.`)}`;

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="container-content">
        <div className="text-center">
          <h2 className="h-section">Simple prices. No surprises.</h2>
          <p className="lead mx-auto">Start with a website, auto-reply, or both. You see a free demo before you pay.</p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="flex flex-col rounded-[28px] border border-accent bg-surface p-6 shadow-[0_24px_60px_-30px_rgba(30,69,199,0.45)] ring-1 ring-accent"
            >
              <h3 className="text-xl">{plan.name}</h3>
              <p className="mt-1 text-sm text-secondary">{plan.tagline}</p>

              <p className="mt-6 font-display text-4xl font-bold">{plan.price}</p>
              <p className="mt-1 text-sm text-secondary">
                {plan.monthly ? `one-time set-up + ${plan.monthly} a month*` : "one time, no monthly fee"}
              </p>
              <p className="mt-2 min-h-[1.25rem] text-sm text-secondary">
                {plan.name === "Website + auto-reply" ? (
                  <><s>₹19,998</s> if bought separately</>
                ) : plan.monthly ? (
                  `Regular price ${offer.regularMonthly} a month`
                ) : null}
              </p>

              <ul className="my-6 space-y-3 border-t border-border pt-6 text-sm">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={demoLink(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex min-h-[48px] items-center justify-center rounded-full bg-accent text-sm font-semibold text-white"
              >
                Get a free demo
              </a>
            </div>
          ))}
        </div>

        <ol className="mt-10 grid gap-6 border-y border-border py-6 md:grid-cols-3">
          {payment.map((step) => (
            <li key={step.title}>
              <p className="font-semibold">{step.title}</p>
              <p className="mt-1 text-sm text-secondary">{step.text}</p>
            </li>
          ))}
        </ol>

        <details className="border-b border-border">
          <summary className="cursor-pointer py-4 font-semibold">What does the monthly fee cover?</summary>
          <ul className="list-disc space-y-2 pb-4 pl-5 text-sm text-secondary">
            {monthlyIncludes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>

        <p className="mt-4 text-xs leading-relaxed text-secondary">
          *{offer.monthlyNote} {pricingFinePrint}{" "}
          <a href="/terms" className="underline">Terms and conditions</a> apply.
        </p>
      </div>
    </section>
  );
}