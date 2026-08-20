"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { enquirySchema, type EnquiryInput } from "@/lib/schemas";

export default function EnquiryPage() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({ resolver: zodResolver(enquirySchema) });

  async function onSubmit(data: EnquiryInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Please check your details and try again.");
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">General Enquiry</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Questions about billing, records, or visiting hours?
          </h1>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          {submitted ? (
            <div className="card mx-auto max-w-lg text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-care-green" />
              <h2 className="mt-3 text-lg font-bold text-brand-deep">Enquiry submitted</h2>
              <p className="mt-2 text-sm text-slate-600">
                Our team will respond to your enquiry within one business day.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-outline mt-5">
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="card mx-auto max-w-2xl space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-field" htmlFor="e-name">Full Name</label>
                  <input id="e-name" className="input-field" {...register("name")} />
                  {errors.name && <p className="mt-1 text-xs text-pulse-red">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="label-field" htmlFor="e-phone">Phone</label>
                  <input id="e-phone" className="input-field" {...register("phone")} />
                  {errors.phone && <p className="mt-1 text-xs text-pulse-red">{errors.phone.message}</p>}
                </div>
              </div>
              <div>
                <label className="label-field" htmlFor="e-email">Email</label>
                <input id="e-email" type="email" className="input-field" {...register("email")} />
                {errors.email && <p className="mt-1 text-xs text-pulse-red">{errors.email.message}</p>}
              </div>
              <div>
                <label className="label-field" htmlFor="e-subject">Subject</label>
                <input id="e-subject" className="input-field" {...register("subject")} />
                {errors.subject && <p className="mt-1 text-xs text-pulse-red">{errors.subject.message}</p>}
              </div>
              <div>
                <label className="label-field" htmlFor="e-message">Message</label>
                <textarea id="e-message" rows={5} className="input-field" {...register("message")} />
                {errors.message && <p className="mt-1 text-xs text-pulse-red">{errors.message.message}</p>}
              </div>
              {serverError && <p className="rounded-lg bg-pulse-red/10 px-4 py-3 text-sm text-pulse-red">{serverError}</p>}
              <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-60">
                {isSubmitting ? "Submitting…" : "Submit Enquiry"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
