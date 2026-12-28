"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { DEMO_LINK, WHATSAPP_NUMBER } from "@/lib/contact";
import { fallbackAnswers } from "@/lib/fallback";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING =
    "Hi! I'm the ManishAI assistant. Ask me about websites, the WhatsApp AI assistant or prices. What kind of business do you run?";


const bubble = "w-fit max-w-[85%] whitespace-pre-wrap rounded-[14px] px-3 py-2 text-sm";
const botBubble = `${bubble} border border-border bg-surface`;
const chip = "min-h-[44px] rounded border border-accent px-3 text-sm font-semibold text-accent";

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Msg[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (open) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages, loading, open]);

    // Keep the latest state reachable from the window event listener below.
    const sendRef = useRef<(text: string) => void>(() => { });
    const messagesRef = useRef<Msg[]>([]);
    const loadingRef = useRef(false);
    const pendingRef = useRef<string | null>(null); // message waiting for the current reply to finish
    useEffect(() => {
        sendRef.current = send;
        messagesRef.current = messages;
        loadingRef.current = loading;
    });

    // If a button was clicked while a reply was loading, send it once that reply is done.
    useEffect(() => {
        if (!loading && pendingRef.current) {
            const queued = pendingRef.current;
            pendingRef.current = null;
            sendRef.current(queued);
        }
    }, [loading]);

    // Any button on the page can open the chat via openChat() from lib/contact.ts
    useEffect(() => {
        const onOpen = (e: Event) => {
            setOpen(true);
            const message = (e as CustomEvent<{ message?: string }>).detail?.message;
            if (!message) return;
            const lastUser = [...messagesRef.current].reverse().find((m) => m.role === "user");
            if (lastUser?.content === message) return; // don't repeat on double clicks
            if (loadingRef.current) {
                pendingRef.current = message;
                return;
            }
            sendRef.current(message);
        };
        window.addEventListener("manishai:open-chat", onOpen);
        return () => window.removeEventListener("manishai:open-chat", onOpen);
    }, []);

    useEffect(() => {
        if (!open) return;
        inputRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    async function send(text: string) {
        const content = text.trim();
        if (!content || loading) return;

        const next: Msg[] = [...messages, { role: "user", content }];
        setMessages(next);
        setInput("");
        setLoading(true);
        setFailed(false);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: next }),
            });
            const data = await res.json();
            if (!res.ok || !data.reply) throw new Error(data.error ?? "failed");
            setMessages([...next, { role: "assistant", content: data.reply }]);
        } catch {
            setFailed(true);
            setMessages([
                ...next,
                { role: "assistant", content: "Sorry, I couldn't reply just now. Tap a question below, or continue on WhatsApp." },
            ]);
        } finally {
            setLoading(false);
        }
    }

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 700);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Ready answers that work without the AI.
    function answer(item: (typeof fallbackAnswers)[number]) {
        setMessages([
            ...messages,
            { role: "user", content: item.question },
            { role: "assistant", content: item.answer },
        ]);
    }

    // What the visitor typed goes into the WhatsApp message, so Manish gets the context.
    const asked = messages.filter((m) => m.role === "user").map((m) => m.content).join(" | ").slice(-600);
    const whatsappLink = asked
        ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Manish, I'd like a free demo. From the website chat: ${asked}`)}`
        : DEMO_LINK;

    // Full screen on phones, a panel in the corner on larger screens.
    return (
        <>
            {!open && scrolled && (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Open chat"
                    className="fixed bottom-4 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-[0_10px_30px_-10px_rgba(20,23,31,0.6)]"
                >
                    <MessageCircle aria-hidden="true" className="h-6 w-6" />
                </button>
            )}

            <div
                role="dialog"
                aria-label="Chat with ManishAI assistant"
                className={`fixed inset-x-0 top-0 z-[60] flex h-[100dvh] flex-col bg-background duration-500 sm:inset-auto sm:bottom-4 sm:right-4 sm:h-[560px] sm:max-h-[calc(100dvh-2rem)] sm:w-[380px] sm:overflow-hidden sm:rounded-[28px] sm:border sm:border-border ${
                    open
                        ? "visible transition-[clip-path] [clip-path:circle(150%_at_calc(100%-44px)_calc(100%-44px))]"
                        : "invisible transition-[clip-path,visibility] [clip-path:circle(0%_at_calc(100%-44px)_calc(100%-44px))]"
                }`}
            >
            <div className="flex items-center justify-between bg-accent py-2 pl-5 pr-2 text-white">
                <p className="font-semibold">ManishAI Assistant</p>
                <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close chat"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-accent"
                >
                    <X aria-hidden="true" className="h-5 w-5" />
                </button>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto p-4" aria-live="polite">
                <p className={botBubble}>{GREETING}</p>
                {messages.map((m, i) => (
                    <p key={i} className={m.role === "user" ? `${bubble} ml-auto bg-accent text-white` : botBubble}>
                        {m.content}
                    </p>
                ))}
                {loading && <p className={`${botBubble} text-secondary`}>Typing...</p>}

                {(messages.length === 0 || failed) && !loading && (
                    <div className="flex flex-col items-end gap-2 pt-3">
                        {fallbackAnswers.map((item) => (
                            <button key={item.question} type="button" onClick={() => answer(item)} className={chip}>
                                {item.question}
                            </button>
                        ))}
                    </div>
                )}

                <div ref={endRef} />
            </div>



            <div className="border-t border-border bg-surface p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        send(input);
                    }}
                    className="flex gap-2"
                >
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        maxLength={500}
                        placeholder="Type your message"
                        aria-label="Your message"
                        className="min-h-[48px] min-w-0 flex-1 rounded border border-border px-3 text-base focus:border-accent focus:outline-none"
                    />
                    <button type="submit" disabled={loading || !input.trim()} className="btn-primary w-auto disabled:opacity-40">
                        Send
                    </button>
                </form>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-2 block py-2 text-center text-sm font-semibold text-whatsapp">
                    Continue on WhatsApp
                </a>
                <p className="text-center text-xs text-secondary">
                    AI replies can be wrong. Chats go to an AI provider. <a href="/privacy" className="underline">Privacy</a>
                </p>
            </div>
            </div>
        </>
    );
}