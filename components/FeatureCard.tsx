type FeatureCardProps = {
  title: string;
  description: string;
  icon: string;
};

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <article className="group rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/10 transition hover:-translate-y-1 hover:border-sky-400/40">
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900 text-2xl text-sky-300 shadow-lg shadow-slate-950/20">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-slate-400 leading-7">{description}</p>
    </article>
  );
}
