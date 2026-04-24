import type { Testimonial } from "@/lib/data";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-6 text-slate-200 shadow-lg shadow-slate-950/10">
      <p className="text-base leading-7 text-slate-300">“{testimonial.quote}”</p>
      <div className="mt-6 flex items-center gap-4">
        <img src={testimonial.avatar} alt={testimonial.name} className="h-14 w-14 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-white">{testimonial.name}</p>
          <p className="text-sm text-slate-400">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
}
