import { team } from "@/lib/data";
import { TeamCard } from "@/components/TeamCard";

export default function AboutPage() {
  return (
    <main className="bg-slate-950 text-slate-50">
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="max-w-3xl space-y-6">
          <span className="text-sm uppercase tracking-[0.35em] text-sky-300">About Azure Shores</span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">A boutique hotel designed for calm, curated travel.</h1>
          <p className="text-lg leading-8 text-slate-300">
            Azure Shores Hotel delivers premium hospitality in a quiet, modern atmosphere. From elevated suites to spa experiences and locally inspired cuisine, every guest stay is created with intention.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Our Mission</h2>
            <p className="mt-4 text-slate-300 leading-7">
              We create spaces that feel open, thoughtful, and effortless. Guests return for the calm energy, exceptional service, and premium amenities that support meaningful stays.
            </p>
          </article>
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Our Vision</h2>
            <p className="mt-4 text-slate-300 leading-7">
              We are building a modern hospitality brand that blends warm service with contemporary design, inspiring travelers through thoughtful details and authentic experiences.
            </p>
          </article>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Why stay with us</h2>
            <p className="mt-4 text-slate-300 leading-7">
              We combine elegant design, genuine service, and carefully curated hospitality so each stay feels effortless from arrival to departure.
            </p>
          </article>
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Sustainability</h2>
            <p className="mt-4 text-slate-300 leading-7">
              Our experiences are designed with eco-conscious practices that preserve the natural surroundings and uplift local communities.
            </p>
          </article>
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Guest-first service</h2>
            <p className="mt-4 text-slate-300 leading-7">
              Every detail is personalized, whether it is special food preferences, restful amenities, or quiet moments tailored to your rhythm.
            </p>
          </article>
        </div>

        <section className="mt-20">
          <div className="flex items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Leadership</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Meet our team</h2>
            </div>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
