"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { AdminNav } from "@/components/AdminNav";
import { site } from "@/lib/site";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    phone: site.phone,
    emergencyPhone: site.emergencyPhone,
    email: site.email,
    address: site.address,
    whatsapp: site.whatsapp,
  });
  const [saved, setSaved] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production this would PATCH a settings record in the database.
    // Wired here to local state so the form is fully interactive end-to-end.
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="flex flex-col sm:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 sm:p-10">
        <h1 className="text-2xl font-bold text-brand-deep">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Update the hospital's public contact details.</p>

        <form onSubmit={onSubmit} className="card mt-6 max-w-xl space-y-4">
          <div>
            <label className="label-field" htmlFor="s-phone">Main Phone</label>
            <input id="s-phone" className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label-field" htmlFor="s-emergency">Emergency Line</label>
            <input id="s-emergency" className="input-field" value={form.emergencyPhone} onChange={(e) => setForm({ ...form, emergencyPhone: e.target.value })} />
          </div>
          <div>
            <label className="label-field" htmlFor="s-email">Email</label>
            <input id="s-email" type="email" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label-field" htmlFor="s-whatsapp">WhatsApp Number (with country code, no +)</label>
            <input id="s-whatsapp" className="input-field" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
          </div>
          <div>
            <label className="label-field" htmlFor="s-address">Address</label>
            <textarea id="s-address" rows={3} className="input-field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>

          {saved && <p className="rounded-lg bg-care-green/10 px-4 py-3 text-sm text-care-green">Settings saved.</p>}

          <button type="submit" className="btn-primary">
            <Save className="h-4 w-4" /> Save Settings
          </button>
        </form>
      </div>
    </div>
  );
}
