import Image from "next/image";
import { Target, Eye, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { site } from "@/lib/site";

const values = [
  { icon: HeartHandshake, title: "Patients first", text: "Every decision is weighed against one question: is this best for the person in front of us." },
  { icon: ShieldCheck, title: "Clinical honesty", text: "We explain what we know, what we don't, and what happens next — in plain language." },
  { icon: Users, title: "One team", text: "Nursing, diagnostics, and specialists coordinate on your case instead of working in silos." },
];

const leaders = [
  { name: "Dr. Suresh Chandra", role: "Founder & Chief Medical Director", bio: "Established the hospital in 1987 and led its growth into a regional trauma referral centre." },
  { name: "Dr. Meera Chandra", role: "Medical Superintendent", bio: "Oversees clinical quality and the trauma & emergency response protocols hospital-wide." },
  { name: "Anil Verma", role: "Chief Operating Officer", bio: "Runs day-to-day hospital operations, from bed management to pharmacy supply chains." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">About us</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            {new Date().getFullYear() - site.since} years of showing up for this region
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            {site.name} opened in {site.since} as a small nursing home on the outskirts of town.
            Today it's a {"220+"}-bed multi-speciality hospital and Level II trauma centre —
            grown one referral, one recovery, at a time.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative h-72 overflow-hidden rounded-2xl sm:h-96">
            <Image
              src="https://images.unsplash.com/photo-1587351021355-a479a299d2f9?q=80&w=1200&auto=format&fit=crop"
              alt="Hospital corridor"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="eyebrow">Our history</span>
            <h2 className="mt-2 text-2xl font-bold text-brand-deep sm:text-3xl">From ten beds to a trauma referral centre</h2>
            <p className="mt-4 text-sm text-slate-600 sm:text-base">
              Dr. Suresh Chandra founded the hospital with ten beds and a single operating theatre,
              built to serve a stretch of highway with no nearby emergency care. As the town grew,
              so did the hospital — a dedicated trauma bay in 1998, a cardiac catheterization lab in
              2007, and a 24x7 dialysis unit in 2015.
            </p>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              What hasn't changed is the reason it exists: getting care to people fast, and treating
              them like more than a bed number once they're here.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 section-pad">
        <div className="container-page grid gap-8 sm:grid-cols-2">
          <div className="card">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
              <Target className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-brand-deep">Our Mission</h3>
            <p className="mt-2 text-sm text-slate-600">
              To deliver fast, honest, and thorough medical care — trauma to preventive — to
              every patient who walks through our doors, regardless of how they arrived.
            </p>
          </div>
          <div className="card">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-care-teal/10 text-care-teal">
              <Eye className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-brand-deep">Our Vision</h3>
            <p className="mt-2 text-sm text-slate-600">
              To be the region's most trusted hospital: the first call in an emergency and the
              first choice for ongoing care.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <span className="eyebrow">What we hold to</span>
          <h2 className="mt-2 text-2xl font-bold text-brand-deep sm:text-3xl">Core values</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card">
                <v.icon className="h-6 w-6 text-pulse-red" />
                <h3 className="mt-3 text-base font-bold text-brand-deep">{v.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 section-pad">
        <div className="container-page">
          <span className="eyebrow">Leadership</span>
          <h2 className="mt-2 text-2xl font-bold text-brand-deep sm:text-3xl">The people steering it</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {leaders.map((l) => (
              <div key={l.name} className="card">
                <h3 className="text-base font-bold text-brand-deep">{l.name}</h3>
                <p className="text-sm font-medium text-care-teal">{l.role}</p>
                <p className="mt-2 text-sm text-slate-600">{l.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
