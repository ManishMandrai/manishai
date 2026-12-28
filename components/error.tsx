"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center bg-primary pb-16 pt-28 text-white">
      <div className="container-content text-center">
        <h1 className="text-4xl md:text-6xl">Something broke. Our fault.</h1>
        <p className="mx-auto mt-4 max-w-prose text-white/75">Try once more. It often works the second time.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="min-h-[52px] rounded-full bg-white px-7 font-semibold text-primary">
            Try again
          </button>
          <a href="/" className="inline-flex min-h-[52px] items-center rounded-full border border-white/40 px-7 font-semibold">
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}