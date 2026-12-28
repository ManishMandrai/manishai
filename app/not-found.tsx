import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-accent pb-16 pt-28 text-white">
      <div className="container-content text-center">
        <p className="font-display text-8xl font-bold md:text-9xl">404</p>
        <h1 className="mt-4 text-3xl md:text-5xl">This page left us on seen.</h1>
        <div className="mx-auto mt-8 max-w-sm space-y-3 rounded-[28px] bg-background p-4 text-left text-sm text-primary">
          <p className="ml-auto w-fit rounded-[20px] bg-accent px-4 py-3 text-white">Hello? Are you there?</p>
          <p className="w-fit rounded-[20px] bg-surface px-4 py-3">No. This page doesn&apos;t exist.</p>
        </div>
        <Link href="/" className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-white px-7 font-semibold text-accent">
          Take me home
        </Link>
      </div>
    </main>
  );
}