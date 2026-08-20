"use client";

import { useState } from "react";
import { Briefcase, MapPin, X } from "lucide-react";
import { jobs } from "@/data/jobs";

export default function CareersPage() {
  const [activeJob, setActiveJob] = useState<(typeof jobs)[number] | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function closeModal() {
    setActiveJob(null);
    setSubmitted(false);
  }

  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">Careers</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Work somewhere your shift actually matters
          </h1>
          <p className="mt-4 max-w-xl text-white/80">
            We're hiring across nursing, diagnostics, pharmacy, and emergency response.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <div key={job.id} className="card flex flex-col">
              <span className="eyebrow">{job.department}</span>
              <h3 className="mt-2 text-base font-bold text-brand-deep">{job.title}</h3>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {job.type}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
              </div>
              <button onClick={() => setActiveJob(job)} className="btn-primary mt-5 !py-2.5 text-xs">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {activeJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/50 p-4" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-soft">
            <button onClick={closeModal} className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100" aria-label="Close">
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <h2 className="text-lg font-bold text-brand-deep">Application received</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Thanks for applying to {activeJob.title}. Our HR team will reach out if there's a
                  fit for the next round.
                </p>
                <button onClick={closeModal} className="btn-outline mt-5">Close</button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <h2 className="text-lg font-bold text-brand-deep">Apply — {activeJob.title}</h2>
                <div>
                  <label className="label-field" htmlFor="apply-name">Full Name</label>
                  <input id="apply-name" required className="input-field" />
                </div>
                <div>
                  <label className="label-field" htmlFor="apply-email">Email</label>
                  <input id="apply-email" type="email" required className="input-field" />
                </div>
                <div>
                  <label className="label-field" htmlFor="apply-phone">Phone</label>
                  <input id="apply-phone" required className="input-field" />
                </div>
                <div>
                  <label className="label-field" htmlFor="apply-note">Why you're a fit (optional)</label>
                  <textarea id="apply-note" rows={3} className="input-field" />
                </div>
                <button type="submit" className="btn-primary w-full">Submit Application</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
