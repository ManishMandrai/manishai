import { Building2, GraduationCap, Stethoscope, Store } from "lucide-react";
import { audience } from "@/lib/audience";

const icons = [Stethoscope, GraduationCap, Building2, Store]; // same order as audience.businesses

export default function Audience() {
  return (
    <section id="who" className="py-16 md:py-24">
      <div className="container-content">
        <h2 className="h-section">{audience.title}</h2>

        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {audience.businesses.map((business, i) => {
            const Icon = icons[i];
            return (
              <li key={business.name} className="flex flex-col rounded-[20px] border border-border bg-surface p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                  <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
                </span>
                <h3 className="mt-3 text-base leading-snug">{business.name}</h3>
                <p className="mt-1 text-sm leading-snug text-secondary">{business.help}</p>
                <div className="mt-auto pt-3">
                  <p className="inline-block rounded-[14px] rounded-bl-[4px] bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
                    {business.message}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-secondary">{audience.other}</p>
      </div>
    </section>
  );
}