import Link from "next/link";
import { Check } from "lucide-react";
import { CTASection } from "@/components/CTASection";

const packages = [
  {
    name: "Basic",
    price: "₹1,499",
    description: "A yearly baseline for anyone who wants to keep tabs on the essentials.",
    tests: ["Complete Blood Count", "Blood Sugar (Fasting)", "Lipid Profile", "Urine Routine", "BMI & Blood Pressure"],
    highlight: false,
  },
  {
    name: "Advanced",
    price: "₹3,499",
    description: "Wider coverage for anyone over 35 or managing a family history of chronic illness.",
    tests: [
      "Everything in Basic",
      "Liver Function Test",
      "Kidney Function Test",
      "Thyroid Profile",
      "ECG",
      "Chest X-Ray",
    ],
    highlight: true,
  },
  {
    name: "Executive",
    price: "₹6,999",
    description: "A thorough annual screening, including imaging and a cardiologist consult.",
    tests: [
      "Everything in Advanced",
      "2D Echo",
      "Ultrasound Abdomen",
      "Vitamin D & B12",
      "Cardiologist Consultation",
      "Dietician Consultation",
    ],
    highlight: false,
  },
];

export default function HealthCheckupPage() {
  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">Health Checkup</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Screening packages built around age and risk
          </h1>
          <p className="mt-4 max-w-xl text-white/80">
            Fasting required for Advanced and Executive packages. Reports are ready within 24
            hours and explained by a physician on request.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`card flex flex-col ${pkg.highlight ? "ring-2 ring-brand-blue" : ""}`}
            >
              {pkg.highlight && (
                <span className="mb-3 inline-flex w-fit rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-white">
                  Most Booked
                </span>
              )}
              <h3 className="text-lg font-bold text-brand-deep">{pkg.name}</h3>
              <p className="mt-1 text-2xl font-extrabold text-brand-blue">{pkg.price}</p>
              <p className="mt-2 text-sm text-slate-600">{pkg.description}</p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-600">
                {pkg.tests.map((test) => (
                  <li key={test} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-care-green" /> {test}
                  </li>
                ))}
              </ul>
              <Link href="/appointment" className="btn-primary mt-6">
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CTASection title="Not sure which package fits?" description="Call our health checkup desk and we'll recommend one based on your age and family history." />
    </>
  );
}
