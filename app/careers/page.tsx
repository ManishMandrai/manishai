import type { Metadata } from "next";
import CareersChat from "@/components/CareersChat";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
    title: "Careers | ManishAI",
    description: "No open roles right now. Send your resume for future openings at ManishAI.",
};

export default function CareersPage() {
    return (
        <main className="min-h-screen bg-primary pb-16 pt-28 text-white md:pt-36">
            <div className="container-content grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="inline-block -rotate-6 rounded border-4 border-white px-4 py-2 font-display text-2xl font-bold uppercase">
                        Not hiring
                    </p>
                    <h1 className="mt-8 text-5xl leading-[1.05] md:text-7xl">You found the secret page.</h1>
                    <p className="mt-5 max-w-prose text-lg text-white/75">
                        Nobody was supposed to scroll this far. Since you&apos;re here, take the world&apos;s least official
                        job interview.
                    </p>
                    <p className="mt-6 text-sm text-white/75">
                        Skipping the games? Email your resume to{" "}
                        <a href={`mailto:${EMAIL}`} className="font-semibold text-white underline underline-offset-4">{EMAIL}</a>.
                    </p>
                </div>
                <CareersChat />
            </div>
        </main>
    );
}