"use client";

import Link from "next/link";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-50">
      <div className="max-w-xl rounded-[2rem] border border-slate-800/90 bg-slate-950/95 p-12 text-center shadow-2xl shadow-slate-950/30">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Something went wrong</p>
        <h1 className="mt-6 text-4xl font-semibold">An unexpected error occured.</h1>
        <p className="mt-4 text-slate-400">Please try again or return to the home page. If the issue persists, contact support.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-sky-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Try again
          </button>
          <Link href="/" className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
