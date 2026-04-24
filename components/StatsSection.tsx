"use client";

import { useEffect, useState } from "react";
import type { StatItem } from "@/lib/data";

export default function StatsSection({ stats }: { stats: StatItem[] }) {
  const initialCount = stats.reduce((acc, item) => ({ ...acc, [item.label]: 0 }), {} as Record<string, number>);
  const [counts, setCounts] = useState<Record<string, number>>(initialCount);

  useEffect(() => {
    const duration = 800;
    const step = 40;
    const increments = stats.map((item) => ({ label: item.label, increment: Math.ceil(item.value / (duration / step)), target: item.value }));
    const timer = window.setInterval(() => {
      setCounts((current) => {
        const next = { ...current };
        let done = true;
        increments.forEach(({ label, increment, target }) => {
          if (next[label] < target) {
            done = false;
            next[label] = Math.min(target, next[label] + increment);
          }
        });
        if (done) {
          window.clearInterval(timer);
        }
        return next;
      });
    }, step);
    return () => window.clearInterval(timer);
  }, [stats]);

  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {stats.map((item) => (
        <div key={item.label} className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 text-center shadow-xl shadow-slate-950/10">
          <p className="text-4xl font-semibold text-white">{counts[item.label] || 0}{item.suffix}</p>
          <p className="mt-4 text-slate-400">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
