"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { DoctorCard } from "@/components/DoctorCard";
import { doctors, specialities } from "@/data/doctors";

function FindDoctorInner() {
  const params = useSearchParams();
  const [query, setQuery] = useState("");
  const [specialization, setSpecialization] = useState(params.get("specialization") ?? "all");

  const filtered = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesQuery =
        query.trim().length === 0 || doc.name.toLowerCase().includes(query.trim().toLowerCase());
      const matchesSpecialization = specialization === "all" || doc.specialization === specialization;
      return matchesQuery && matchesSpecialization;
    });
  }, [query, specialization]);

  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">Find a Doctor</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            The right specialist, not just the next slot
          </h1>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <div className="card flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctor by name…"
                className="input-field pl-10"
              />
            </div>
            <select
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="input-field sm:w-64"
            >
              <option value="all">All Specializations</option>
              {specialities.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            {filtered.length} doctor{filtered.length !== 1 ? "s" : ""} found
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
            {filtered.length === 0 && (
              <div className="card col-span-full text-center text-sm text-slate-500">
                No doctors match that search. Try a different name or specialization.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default function FindDoctorPage() {
  return (
    <Suspense fallback={null}>
      <FindDoctorInner />
    </Suspense>
  );
}
