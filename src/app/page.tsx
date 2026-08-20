import Image from "next/image";
import Link from "next/link";
import { PhoneCall, CalendarCheck, ShieldCheck, Ambulance as AmbulanceIcon } from "lucide-react";
import { WhatsAppPopup } from "@/components/WhatsAppPopup";
import { StatStrip } from "@/components/StatStrip";
import { CTASection } from "@/components/CTASection";
import { DoctorCard } from "@/components/DoctorCard";
import { SpecialityIcon } from "@/components/SpecialityIcon";
import { VitalDivider } from "@/components/VitalDivider";
import { site } from "@/lib/site";
import { specialities } from "@/data/doctors";
import { doctors } from "@/data/doctors";

const highlights = specialities.slice(0, 6);

export default function HomePage() {
  return (
    <>
      <WhatsAppPopup />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"
            alt=""
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-deep via-brand-deep/95 to-brand-deep/70" />
        </div>

        <div className="container-page relative py-20 sm:py-28">
          <span className="eyebrow text-care-teal">
            <AmbulanceIcon className="h-4 w-4" /> 24x7 Trauma & Emergency — Since {site.since}
          </span>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Every second is monitored. Every patient is known.
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/80 sm:text-lg">
            For {new Date().getFullYear() - site.since} years, Maa Gayatri Hospital &amp; Trauma
            Centre has treated this region's emergencies and everyday care with the same close
            attention — a Level II trauma bay, 24 specialities, and a team that doesn't hand you off.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/appointment" className="btn-primary">
              <CalendarCheck className="h-4 w-4" /> Book Appointment
            </Link>
            <a href={`tel:${site.emergencyPhone.replace(/\s/g, "")}`} className="btn-emergency">
              <PhoneCall className="h-4 w-4" /> Emergency: {site.emergencyPhone}
            </a>
          </div>

          <div className="mt-10 w-full max-w-md text-care-teal">
            <VitalDivider />
          </div>
        </div>
      </section>

      {/* Service highlights */}
      <section className="section-pad">
        <div className="container-page">
          <span className="eyebrow">What we treat</span>
          <h2 className="mt-2 text-2xl font-bold text-brand-deep sm:text-3xl">Care organized around you</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            From a scraped knee to a cardiac emergency, each department runs as its own focused
            unit — so you see the right specialist first, not last.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((s) => (
              <div key={s.slug} className="card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <SpecialityIcon name={s.icon} />
                </span>
                <h3 className="mt-4 text-base font-bold text-brand-deep">{s.name}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{s.description}</p>
                <Link
                  href="/specialities"
                  className="mt-4 inline-block text-sm font-semibold text-brand-blue hover:text-brand-deep"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/specialities" className="btn-outline">
              View All Specialities
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us / stats */}
      <section className="bg-slate-50 section-pad">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Why choose us</span>
            <h2 className="mt-2 text-2xl font-bold text-brand-deep sm:text-3xl">
              Built for the moment care can't wait
            </h2>
          </div>
          <div className="mt-10">
            <StatStrip />
          </div>
        </div>
      </section>

      {/* Meet our experts */}
      <section className="section-pad">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Meet our experts</span>
              <h2 className="mt-2 text-2xl font-bold text-brand-deep sm:text-3xl">
                Doctors who stay with your case
              </h2>
            </div>
            <Link href="/find-doctor" className="btn-outline">
              Find a Doctor
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 3).map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional banner */}
      <section className="section-pad">
        <div className="container-page">
          <div className="grid items-center gap-8 rounded-3xl bg-care-teal/10 p-8 sm:grid-cols-2 sm:p-12">
            <div>
              <span className="eyebrow">Full-body health checkup</span>
              <h2 className="mt-2 text-2xl font-bold text-brand-deep sm:text-3xl">
                Catch it early. That's the whole plan.
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Our Basic, Advanced, and Executive packages screen for the conditions that don't
                announce themselves — with results explained by a doctor, not just a printout.
              </p>
              <Link href="/health-checkup" className="btn-primary mt-6">
                <ShieldCheck className="h-4 w-4" /> View Checkup Packages
              </Link>
            </div>
            <div className="relative h-56 overflow-hidden rounded-2xl sm:h-72">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
                alt="Health checkup consultation"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
