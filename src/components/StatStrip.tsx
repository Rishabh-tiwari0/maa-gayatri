import { site } from "@/lib/site";

export function StatStrip() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {site.stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="text-3xl font-extrabold text-brand-deep sm:text-4xl">{stat.value}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500 sm:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
