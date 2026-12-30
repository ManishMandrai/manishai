"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/contact";

const questions = [
  {
    ask: "It's 2:07 a.m. A customer types: “Bhaiya, biryani ka rate kya hai?” What do you do?",

    options: [
      { text: "Reply with the correct price", reply: "Fast and correct. Suspiciously good.", points: 1 },
      { text: "Guess a price and hope", reply: "The shop owner has fainted.", points: 0 },
      { text: "Seen. No reply.", reply: "Ah, a professional blue-ticker.", points: 0 },
    ],
  },
  {
    ask: "Your code works on the first try. Your reaction?",
    options: [
      { text: "Celebrate", reply: "Bold. Very bold.", points: 0 },
      { text: "Get suspicious and test again", reply: "Correct. Trust nothing.", points: 1 },
      { text: "Push on Friday night", reply: "Security has been called.", points: 0 },
    ],
  },
  {
    ask: "A client says: “Small change only.” You hear… ",
    options: [
      { text: "A small change", reply: "Sweet, innocent human.", points: 0 },
      { text: "A new website", reply: "You have seen things.", points: 1 },
      { text: "“Let me write that down”", reply: "Calm and sensible. Rare.", points: 1 },
    ],
  },
];

const bubble = "w-fit max-w-[85%] rounded-[20px] px-4 py-3 text-sm";

export default function CareersChat() {
  const [picks, setPicks] = useState<number[]>([]);
  const done = picks.length === questions.length;
  const score = picks.reduce((sum, pick, i) => sum + questions[i].options[pick].points, 0);
  const mailLink = `mailto:${EMAIL}?subject=${encodeURIComponent(`Resume: I scored ${score}/3 at the 2 a.m. interview`)}`;

  return (
    <div aria-live="polite" className="space-y-3 rounded-[28px] bg-background p-4 text-primary md:p-6">
      {questions.slice(0, picks.length + 1).map((q, i) => (
        <div key={q.ask} className="space-y-3">
          <p className={`${bubble} bg-surface`}>{q.ask}</p>
          {picks[i] === undefined ? (
            <div className="flex flex-col items-end gap-2">
              {q.options.map((option, n) => (
                <button
                  key={option.text}
                  type="button"
                  onClick={() => setPicks([...picks, n])}
                  className="min-h-[44px] rounded-full border border-accent bg-surface px-4 text-sm font-semibold text-accent hover:bg-accent hover:text-white"
                >
                  {option.text}
                </button>
              ))}
            </div>
          ) : (
            <>
              <p className={`${bubble} ml-auto bg-accent text-white`}>{q.options[picks[i]].text}</p>
              <p className={`${bubble} bg-surface`}>{q.options[picks[i]].reply}</p>
            </>
          )}
        </div>
      ))}

      {done && (
        <div className="rounded-[20px] border-2 border-dashed border-accent bg-surface p-5 text-center">
          <p className="font-display text-3xl font-bold">{score}/3</p>
          <p className="mt-2 text-sm">
            {score === 3 ? "Perfect. We are still not hiring." : "Noted. We are still not hiring, so relax."}
          </p>
          <a href={mailLink} className="mt-4 inline-flex min-h-[48px] items-center rounded-full bg-accent px-6 text-sm font-semibold text-white">
            Send your resume anyway
          </a>
          <button type="button" onClick={() => setPicks([])} className="mx-auto mt-2 block py-2 text-sm underline">
            Retake the interview
          </button>
        </div>
      )}
    </div>
  );
}
