import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { site } from "@/lib/site";

export function CTASection({
  tone = "blue",
  title = "Ready when you need us",
  description = "Book an appointment with the right specialist, or reach the trauma line directly for urgent care.",
}: {
  tone?: "blue" | "red";
  title?: string;
  description?: string;
}) {
  const bg = tone === "red" ? "bg-pulse-red" : "bg-brand-blue";
  return (
    <section className={`${bg} text-white`}>
      <div className="container-page flex flex-col items-center gap-6 py-14 text-center sm:py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="max-w-xl text-sm text-white/85 sm:text-base">{description}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/appointment"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-deep shadow-soft transition hover:bg-slate-100"
          >
            Book Appointment
          </Link>
          <a
            href={`tel:${site.emergencyPhone.replace(/\s/g, "")}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <PhoneCall className="h-4 w-4" /> {site.emergencyPhone}
          </a>
        </div>
      </div>
    </section>
  );
}
