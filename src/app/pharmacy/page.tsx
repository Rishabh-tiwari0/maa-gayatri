import Image from "next/image";
import { Clock, Truck, ShieldCheck, PhoneCall } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { site } from "@/lib/site";

const features = [
  { icon: Clock, title: "Open 24x7", text: "Inside the hospital premises, staffed around the clock — no closing time on a refill." },
  { icon: Truck, title: "Home Delivery", text: "Order by phone or WhatsApp and get medicines delivered within the city same-day." },
  { icon: ShieldCheck, title: "Genuine Stock", text: "Sourced directly from licensed distributors, with cold-chain storage for temperature-sensitive medicines." },
  { icon: PhoneCall, title: "Pharmacist On Call", text: "Speak to a pharmacist about dosage, interactions, or availability before you order." },
];

export default function PharmacyPage() {
  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <span className="eyebrow text-care-teal">Pharmacy</span>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              A pharmacy that's open when the emergency isn't
            </h1>
            <p className="mt-4 text-white/80">
              Our in-house pharmacy stays open 24x7, stocked for both routine prescriptions and
              emergency medicine — no need to search the city at 2 AM.
            </p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn-primary mt-6">
              <PhoneCall className="h-4 w-4" /> Call the Pharmacy
            </a>
          </div>
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80">
            <Image
              src="https://images.unsplash.com/photo-1580281657702-257584239a55?q=80&w=1200&auto=format&fit=crop"
              alt="Hospital pharmacy shelves"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="card">
              <f.icon className="h-6 w-6 text-brand-blue" />
              <h3 className="mt-3 text-base font-bold text-brand-deep">{f.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
