import { websites } from "@/lib/websites";
import { DEMO_LINK } from "@/lib/contact";

export default function Websites() {
    return (
        <section id="services" className="py-12 md:py-20">
            <div className="container-content">
                <h2 className="h-section">{websites.title}</h2>
                <p className="lead">{websites.text}</p>
            </div>

            {/* Swipe sideways on phones */}
            <ul className="container-content mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3">
                {websites.samples.map((site) => (
                    <li key={site.name} className="w-[78%] shrink-0 snap-start md:w-auto">
                        {/* <div className={`flex h-96 flex-col rounded p-6 text-white ${site.colour}`}> */}
                        <div
                            className="flex h-96 flex-col rounded p-6 text-white"
                            style={{ backgroundColor: site.colour }}
                        >
                            <p className="text-sm font-semibold">{site.name}</p>
                            <p className="mt-10 font-display text-3xl font-bold leading-tight">{site.headline}</p>
                            <p className="mt-auto rounded bg-white py-3 text-center text-sm font-semibold text-primary">
                                {site.action}
                            </p>
                        </div>
                        <p className="mt-2 text-sm text-secondary">Sample design: {site.type}</p>
                    </li>
                ))}
            </ul>

            <div className="container-content mt-6">
                <ul className="divide-y divide-border border-y border-border">
                    {websites.includes.map((item) => (
                        <li key={item} className="py-4">{item}</li>
                    ))}
                </ul>
                <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
                    Get a free website demo
                </a>
            </div>
        </section>
    );
}