import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { SpecialityIcon } from "@/components/SpecialityIcon";
import { specialities } from "@/data/doctors";

export default function SpecialitiesPage() {
  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">Specialities</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            24 departments, one coordinated hospital
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Every department is staffed for its own emergencies, not just scheduled visits — so
            urgent cases in any speciality get seen without a transfer.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialities.map((s) => (
            <div key={s.slug} className="card flex flex-col">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                <SpecialityIcon name={s.icon} />
              </span>
              <h3 className="mt-4 text-base font-bold text-brand-deep">{s.name}</h3>
              <p className="mt-1.5 flex-1 text-sm text-slate-600">{s.description}</p>
              <Link
                href={`/find-doctor?specialization=${encodeURIComponent(s.name)}`}
                className="mt-4 inline-block text-sm font-semibold text-brand-blue hover:text-brand-deep"
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CTASection tone="red" title="Not sure which department you need?" description="Call our care line and we'll route you to the right specialist, or straight to trauma & emergency if it can't wait." />
    </>
  );
}
