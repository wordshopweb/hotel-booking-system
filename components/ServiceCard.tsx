import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/data";

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function ServiceCard({ room }: { room: Room }) {
  return (
    <Link href={`/hotel/${room.id}`} className="group overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950/80 transition hover:-translate-y-1 hover:border-sky-400/40 hover:bg-slate-900/90">
      <div className="relative h-64 overflow-hidden rounded-t-[2rem] bg-slate-800">
        <Image
          src={room.images[0]}
          alt={room.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 px-6 py-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">{room.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{room.tagline}</p>
          </div>
          <span className="rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-sky-300">
            {formatter.format(room.price)}
          </span>
        </div>
        <p className="text-sm leading-6 text-slate-300">{room.description}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {room.features.slice(0, 3).map((feature) => (
            <span key={feature} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
              {feature}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
