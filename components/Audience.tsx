import { audience } from "@/lib/audience";

export default function Audience() {
  return (
    <section id="who" className="py-12 md:py-20">
      <div className="container-content">
        <h2 className="h-section">{audience.title}</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {audience.businesses.map((business) => (
            <li key={business.name} className="py-6 md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-xl">{business.name}</h3>
                <p className="mt-2 inline-block rounded-[14px] bg-accent px-3 py-2 text-sm text-white">
                  {business.message}
                </p>
              </div>
              <p className="mt-3 text-secondary md:mt-0">{business.help}</p>
            </li>
          ))}
        </ul>
        <p className="lead">{audience.other}</p>
      </div>
    </section>
  );
}