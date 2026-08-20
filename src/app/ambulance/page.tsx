import Image from "next/image";
import { PhoneCall, Siren, Cross, Radio, Clock } from "lucide-react";
import { site } from "@/lib/site";

const features = [
  { icon: Clock, title: "24x7 Dispatch", text: "Ambulances on standby around the clock, dispatched the moment you call." },
  { icon: Cross, title: "ICU-Equipped", text: "Ventilators, defibrillators, and trained paramedics for critical transport." },
  { icon: Siren, title: "Trauma Support", text: "Direct radio link to our trauma bay so the team is ready before you arrive." },
  { icon: Radio, title: "Live Coordination", text: "Dispatch stays in contact with the hospital throughout transport." },
];

export default function AmbulancePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-pulse-red text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?q=80&w=2000&auto=format&fit=crop"
            alt=""
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="container-page relative py-16 sm:py-20">
          <span className="eyebrow text-white/90">Emergency Ambulance</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            One call. An ICU-equipped ambulance, dispatched now.
          </h1>
          <p className="mt-4 max-w-xl text-white/85">
            Our fleet runs 24x7 with trauma-trained paramedics on board, in direct contact with
            the hospital's trauma bay for the entire ride.
          </p>
          <a
            href={`tel:${site.emergencyPhone.replace(/\s/g, "")}`}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-extrabold text-pulse-red shadow-soft"
          >
            <PhoneCall className="h-5 w-5" /> {site.emergencyPhone}
          </a>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="card">
              <f.icon className="h-6 w-6 text-pulse-red" />
              <h3 className="mt-3 text-base font-bold text-brand-deep">{f.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 section-pad">
        <div className="container-page text-center">
          <h2 className="text-2xl font-bold text-brand-deep sm:text-3xl">Save this number now</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            In an emergency, seconds matter more than search results. Add our dispatch line to
            your contacts before you need it.
          </p>
          <a href={`tel:${site.emergencyPhone.replace(/\s/g, "")}`} className="btn-emergency mt-6">
            <PhoneCall className="h-4 w-4" /> Call Ambulance Dispatch
          </a>
        </div>
      </section>
    </>
  );
}
