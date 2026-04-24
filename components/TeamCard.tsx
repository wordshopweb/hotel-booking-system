import type { TeamMember } from "@/lib/data";

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="space-y-4 rounded-[2rem] border border-slate-800/90 bg-slate-950/90 p-6 text-slate-100 shadow-lg shadow-slate-950/10">
      <div className="overflow-hidden rounded-[1.75rem] bg-slate-900">
        <img src={member.image} alt={member.name} className="h-72 w-full object-cover" />
      </div>
      <div>
        <h3 className="text-xl font-semibold">{member.name}</h3>
        <p className="mt-2 text-sm text-slate-400">{member.role}</p>
      </div>
    </article>
  );
}
