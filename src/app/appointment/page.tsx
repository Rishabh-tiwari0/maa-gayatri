"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, CalendarCheck } from "lucide-react";
import { appointmentSchema, type AppointmentInput } from "@/lib/schemas";
import { doctors } from "@/data/doctors";
import { site } from "@/lib/site";

function AppointmentForm() {
  const params = useSearchParams();
  const preselectedDoctor = params.get("doctor") ?? "";
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { doctorId: preselectedDoctor },
  });

  async function onSubmit(data: AppointmentInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong. Please try again.");
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "We couldn't reach the server. Please call us to book directly."
      );
    }
  }

  if (submitted) {
    return (
      <div className="card mx-auto max-w-lg text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-care-green" />
        <h2 className="mt-4 text-xl font-bold text-brand-deep">Appointment request received</h2>
        <p className="mt-2 text-sm text-slate-600">
          Our front desk will call you shortly to confirm the date and time. For anything urgent,
          call {site.phone} directly.
        </p>
        <button onClick={() => setSubmitted(false)} className="btn-outline mt-6">
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card mx-auto max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field" htmlFor="patientName">
            Full Name
          </label>
          <input id="patientName" className="input-field" {...register("patientName")} />
          {errors.patientName && <p className="mt-1 text-xs text-pulse-red">{errors.patientName.message}</p>}
        </div>
        <div>
          <label className="label-field" htmlFor="patientPhone">
            Phone Number
          </label>
          <input id="patientPhone" className="input-field" {...register("patientPhone")} />
          {errors.patientPhone && <p className="mt-1 text-xs text-pulse-red">{errors.patientPhone.message}</p>}
        </div>
      </div>

      <div>
        <label className="label-field" htmlFor="patientEmail">
          Email Address
        </label>
        <input id="patientEmail" type="email" className="input-field" {...register("patientEmail")} />
        {errors.patientEmail && <p className="mt-1 text-xs text-pulse-red">{errors.patientEmail.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field" htmlFor="doctorId">
            Select Doctor
          </label>
          <select id="doctorId" className="input-field" {...register("doctorId")}>
            <option value="">Choose a doctor…</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} — {doc.specialization}
              </option>
            ))}
          </select>
          {errors.doctorId && <p className="mt-1 text-xs text-pulse-red">{errors.doctorId.message}</p>}
        </div>
        <div>
          <label className="label-field" htmlFor="appointmentDate">
            Preferred Date
          </label>
          <input
            id="appointmentDate"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            className="input-field"
            {...register("appointmentDate")}
          />
          {errors.appointmentDate && (
            <p className="mt-1 text-xs text-pulse-red">{errors.appointmentDate.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="label-field" htmlFor="message">
          Notes for the doctor (optional)
        </label>
        <textarea id="message" rows={4} className="input-field" {...register("message")} />
        {errors.message && <p className="mt-1 text-xs text-pulse-red">{errors.message.message}</p>}
      </div>

      {serverError && (
        <p className="rounded-lg bg-pulse-red/10 px-4 py-3 text-sm text-pulse-red">{serverError}</p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-60">
        <CalendarCheck className="h-4 w-4" /> {isSubmitting ? "Submitting…" : "Request Appointment"}
      </button>
    </form>
  );
}

export default function AppointmentPage() {
  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">Book Appointment</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            A few details, and we'll take it from there
          </h1>
          <p className="mt-4 max-w-xl text-white/80">
            For emergencies, please call {site.emergencyPhone} instead of booking online.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <Suspense fallback={null}>
            <AppointmentForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
