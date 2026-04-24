import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-50">
      <div className="max-w-xl rounded-[2rem] border border-slate-800/90 bg-slate-950/95 p-12 text-center shadow-2xl shadow-slate-950/30">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Page not found</p>
        <h1 className="mt-6 text-4xl font-semibold">We couldn&apos;t find that page.</h1>
        <p className="mt-4 text-slate-400">Return to the home page to continue exploring our rooms and services.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-sky-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300">
          Go home
        </Link>
      </div>
    </main>
  );
}
