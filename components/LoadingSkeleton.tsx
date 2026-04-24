export default function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse px-6 py-10 md:px-10">
      <div className="h-80 rounded-[2rem] bg-slate-800/70"></div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="h-48 rounded-[2rem] bg-slate-800/70"></div>
        <div className="h-48 rounded-[2rem] bg-slate-800/70"></div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="h-48 rounded-[2rem] bg-slate-800/70"></div>
        <div className="h-48 rounded-[2rem] bg-slate-800/70"></div>
        <div className="h-48 rounded-[2rem] bg-slate-800/70"></div>
      </div>
    </div>
  );
}
