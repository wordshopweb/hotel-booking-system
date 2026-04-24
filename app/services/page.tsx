import { rooms } from "@/lib/data";
import { ServiceCard } from "@/components/ServiceCard";

export default function ServicesPage() {
  return (
    <main className="bg-slate-950 text-slate-50">
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="max-w-3xl space-y-6">
          <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Rooms & Suites</span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Discover a room for every type of stay.</h1>
          <p className="text-lg leading-8 text-slate-300">
            Book one of our signature rooms crafted for relaxation, elevated comfort, and memorable moments by the water.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Complimentary breakfast</h2>
            <p className="mt-4 text-slate-300 leading-7">Start each morning with a seasonal menu featuring fresh, local ingredients and peaceful dining.</p>
          </article>
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Flexible booking</h2>
            <p className="mt-4 text-slate-300 leading-7">Enjoy flexible reservation options and clear cancellation policies for a relaxing travel planning experience.</p>
          </article>
          <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h2 className="text-2xl font-semibold text-white">Direct concierge support</h2>
            <p className="mt-4 text-slate-300 leading-7">Book dinner, spa appointments, or local experiences with personalized assistance from our concierge team.</p>
          </article>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {rooms.map((room) => (
            <ServiceCard key={room.id} room={room} />
          ))}
        </div>
      </section>
    </main>
  );
}
