"use client";

import { useEffect, useState } from "react";
import { hero, heroDemo } from "@/lib/hero";
import { DEMO_LINK, openChat } from "@/lib/contact";


const total = heroDemo.chat.length;

export default function Hero() {
    // 0 = website screen. 1 and above = number of chat messages shown.
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setStep(total);
            return;
        }
        if (step >= total) return;
        const timer = setTimeout(() => setStep(step + 1), step === 0 ? 2500 : 1100);
        return () => clearTimeout(timer);
    }, [step]);

    return (
        <section className="pt-16">
            <div className="container-content pb-8 pt-10 text-center md:pb-12 md:pt-20">
                <h1 className="mx-auto max-w-3xl text-[2.5rem] leading-[1.05] md:text-6xl">{hero.title}</h1>
                <p className="lead mx-auto">{hero.text}</p>
                <div className="mt-6 flex justify-center gap-3">
                    <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary w-auto">
                        Get a free demo
                    </a>
                    <button type="button" onClick={() => openChat()} className="btn-outline w-auto">
                        Try our AI
                    </button>
                </div>
            </div>

            {/* Full-width stage: the phone rises out of its bottom edge */}
            <figure className="bg-accent px-5 pt-8 md:pt-12">
                <figcaption className="mb-4 text-center text-sm text-white">
                    {heroDemo.label}
                    <button type="button" onClick={() => setStep(0)} className="ml-3 min-h-[44px] underline">
                        Replay
                    </button>
                </figcaption>

                <div className="mx-auto w-full max-w-[320px] rounded-t-[44px] bg-primary px-2.5 pt-2.5">
                    <div className="flex h-[480px] flex-col overflow-hidden rounded-t-[34px] bg-background">
                        <div className="border-b border-border bg-surface px-5 pb-3 pt-5 font-semibold">
                            {heroDemo.name}
                        </div>

                        {step === 0 ? (
                            <div className="flex flex-1 flex-col bg-surface p-5">
                                <p className="font-display text-3xl font-bold leading-tight">{heroDemo.intro}</p>
                                <ul className="mt-5 divide-y divide-border text-sm">
                                    {heroDemo.services.map((service) => (
                                        <li key={service} className="py-3">{service}</li>
                                    ))}
                                </ul>
                                <button type="button" onClick={() => setStep(1)} className="btn-whatsapp mt-auto sm:w-full">
                                    Book on WhatsApp
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-1 flex-col gap-2 p-3">
                                <p className="text-center text-xs text-secondary">10:42 pm</p>
                                {heroDemo.chat.slice(0, step).map((message, i) => (
                                    <p
                                        key={i}
                                        className={`max-w-[85%] rounded-[14px] px-3 py-2 text-sm ${message.from === "customer" ? "self-end bg-accent text-white" : "self-start bg-surface"
                                            }`}
                                    >
                                        {message.text}
                                    </p>
                                ))}
                            </div>
                        )}

                        {/* Dummy chat box, for show only */}
                        {step > 0 && (
                            <div aria-hidden="true" className="flex gap-2 border-t border-border bg-surface p-3">
                                <span className="flex-1 rounded-full border border-border px-4 py-2 text-sm text-secondary">
                                    Type a message
                                </span>
                                <span className="rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white">Send</span>
                            </div>
                        )}
                    </div>
                </div>
            </figure>
        </section>
    );
}