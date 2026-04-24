import type { Brand } from "@/lib/data";

export default function BrandGrid({ brands }: { brands: Brand[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {brands.map((brand) => (
        <div key={brand.name} className="flex items-center justify-center rounded-3xl border border-slate-800/70 bg-slate-950/80 px-4 py-5 text-center transition hover:-translate-y-0.5 hover:border-sky-400/40">
          <img src={brand.logo} alt={brand.name} className="h-10 object-contain" />
        </div>
      ))}
    </div>
  );
}
