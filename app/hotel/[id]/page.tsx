import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms } from "@/lib/data";

type Props = {
  params: { id: string };
};

export default function HotelDetailPage({ params }: Props) {
  const room = rooms.find((item) => item.id === params.id);
  if (!room) {
    notFound();
  }

  return (
    <main className="bg-slate-950 text-slate-50">
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="flex flex-col gap-6 sm:items-start sm:justify-between sm:gap-0 md:flex-row md:items-end">
          <div className="max-w-3xl space-y-4">
            <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Suite details</span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{room.name}</h1>
            <p className="text-lg leading-8 text-slate-300">{room.tagline}</p>
          </div>
          <div className="rounded-full border border-slate-800/90 bg-slate-950/70 px-6 py-3 text-sm font-semibold text-sky-300">
            Starting at ${room.price}/night
          </div>
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {room.images.map((image) => (
                <div key={image} className="relative overflow-hidden rounded-[2rem] bg-slate-900 h-72">
                  <Image src={image} alt={room.name} fill className="object-cover" />
                </div>
              ))}
            </div>
            <div className="space-y-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/10">
              <h2 className="text-2xl font-semibold text-white">Experience</h2>
              <p className="text-slate-300 leading-7">{room.description}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {room.features.map((feature) => (
                  <span key={feature} className="rounded-full bg-slate-900 px-4 py-3 text-sm text-slate-300">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">Reserve this suite for a calm getaway with premium service.</p>
                <Link href="/contact" className="rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300">
                  Book this room
                </Link>
              </div>
            </div>
          </div>

          <aside className="space-y-6 rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/10">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Need help?</p>
              <h2 className="mt-3 text-2xl font-semibold">Personalized support</h2>
              <p className="mt-3 text-slate-300 leading-7">
                Our guest services team is available 24/7 to help with special arrangements, late check-in, and dining reservations.
              </p>
            </div>
            <div className="space-y-4 rounded-[1.75rem] border border-slate-800/90 bg-slate-950 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Contact</p>
              <p className="font-semibold text-white">+1 (234) 567-890</p>
              <Link href="mailto:stay@azureshores.com" className="text-sky-300 hover:text-white">
                stay@azureshores.com
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
