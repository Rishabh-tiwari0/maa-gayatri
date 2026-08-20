"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/schemas";
import { site } from "@/lib/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(data: ContactInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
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
          <span className="eyebrow text-care-teal">Contact</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">Reach us directly</h1>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            {submitted ? (
              <div className="card text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-care-green" />
                <h2 className="mt-3 text-lg font-bold text-brand-deep">Message sent</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Thanks for reaching out — our team will get back to you shortly.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-outline mt-5">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
                <div>
                  <label className="label-field" htmlFor="c-name">Full Name</label>
                  <input id="c-name" className="input-field" {...register("name")} />
                  {errors.name && <p className="mt-1 text-xs text-pulse-red">{errors.name.message}</p>}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-field" htmlFor="c-email">Email</label>
                    <input id="c-email" type="email" className="input-field" {...register("email")} />
                    {errors.email && <p className="mt-1 text-xs text-pulse-red">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="label-field" htmlFor="c-phone">Phone</label>
                    <input id="c-phone" className="input-field" {...register("phone")} />
                    {errors.phone && <p className="mt-1 text-xs text-pulse-red">{errors.phone.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="label-field" htmlFor="c-message">Message</label>
                  <textarea id="c-message" rows={5} className="input-field" {...register("message")} />
                  {errors.message && <p className="mt-1 text-xs text-pulse-red">{errors.message.message}</p>}
                </div>
                {serverError && <p className="rounded-lg bg-pulse-red/10 px-4 py-3 text-sm text-pulse-red">{serverError}</p>}
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-60">
                  {isSubmitting ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <div className="card space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                <p className="text-sm text-slate-600">{site.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-blue" />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-sm text-slate-600 hover:text-brand-blue">
                  {site.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-brand-blue" />
                <a href={`mailto:${site.email}`} className="text-sm text-slate-600 hover:text-brand-blue">
                  {site.email}
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl shadow-card">
              <iframe
                title="Hospital location map"
                src={site.mapsEmbed}
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
