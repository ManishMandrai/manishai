import { plans, offer, pricingFinePrint } from "@/lib/pricing";
import { DEMO_LINK } from "@/lib/contact";

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-content">
        <h2 className="h-section">Pricing</h2>
        <p className="lead">Take one, or both together.</p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className="box flex flex-col">
              <h3 className="text-xl">{plan.name}</h3>
              <p className="mt-3 font-display text-4xl font-bold">{plan.price}</p>
              <p className="text-sm text-secondary">
                {plan.monthly ? `one time, then ${plan.monthly} a month` : "one time"}
              </p>
              <ul className="my-5 divide-y divide-border border-y border-border text-sm">
                {plan.items.map((item) => (
                  <li key={item} className="py-3">{item}</li>
                ))}
              </ul>
              <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mt-auto sm:w-full">
                Get a free demo
              </a>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-prose text-sm text-secondary">
          Monthly price: {offer.monthlyNote} {pricingFinePrint}
        </p>
      </div>
    </section>
  );
}