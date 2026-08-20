"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { AdminNav } from "@/components/AdminNav";

type Doctor = {
  id: string;
  name: string;
  specialization: string;
  contact: string;
  availability: string;
};

const emptyForm = { name: "", specialization: "", contact: "", availability: "" };

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/doctors");
    if (res.ok) {
      const data = await res.json();
      setDoctors(data.doctors);
    } else {
      setError("Could not load doctors.");
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setForm(emptyForm);
    setEditingId(null);
    setFormOpen(true);
  }

  function openEdit(doc: Doctor) {
    setForm({
      name: doc.name,
      specialization: doc.specialization,
      contact: doc.contact,
      availability: doc.availability,
    });
    setEditingId(doc.id);
    setFormOpen(true);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const url = editingId ? `/api/admin/doctors/${editingId}` : "/api/admin/doctors";
    const method = editingId ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setFormOpen(false);
      load();
    } else {
      setError("Could not save doctor. Check the fields and try again.");
    }
  }

  async function onDelete(id: string) {
    if (!confirm("Remove this doctor?")) return;
    const res = await fetch(`/api/admin/doctors/${id}`, { method: "DELETE" });
    if (res.ok) load();
  }

  return (
    <div className="flex flex-col sm:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-brand-deep">Doctors</h1>
            <p className="mt-1 text-sm text-slate-500">Add, edit, or remove doctor profiles.</p>
          </div>
          <button onClick={openCreate} className="btn-primary !py-2.5 text-sm">
            <Plus className="h-4 w-4" /> Add Doctor
          </button>
        </div>

        {error && <p className="mt-4 rounded-lg bg-pulse-red/10 px-4 py-3 text-sm text-pulse-red">{error}</p>}

        <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Specialization</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Availability</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-slate-400">Loading…</td>
                </tr>
              )}
              {!loading && doctors.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-slate-400">No doctors yet.</td>
                </tr>
              )}
              {doctors.map((doc) => (
                <tr key={doc.id}>
                  <td className="px-5 py-3 font-medium text-brand-deep">{doc.name}</td>
                  <td className="px-5 py-3">{doc.specialization}</td>
                  <td className="px-5 py-3 text-slate-500">{doc.contact}</td>
                  <td className="px-5 py-3 text-slate-500">{doc.availability}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(doc)} className="rounded-lg p-2 text-brand-blue hover:bg-brand-blue/10" aria-label="Edit">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => onDelete(doc.id)} className="rounded-lg p-2 text-pulse-red hover:bg-pulse-red/10" aria-label="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/50 p-4" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-soft">
            <button onClick={() => setFormOpen(false)} className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-bold text-brand-deep">{editingId ? "Edit Doctor" : "Add Doctor"}</h2>
            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              <div>
                <label className="label-field" htmlFor="d-name">Name</label>
                <input id="d-name" required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label-field" htmlFor="d-spec">Specialization</label>
                <input id="d-spec" required className="input-field" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
              </div>
              <div>
                <label className="label-field" htmlFor="d-contact">Contact</label>
                <input id="d-contact" required className="input-field" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
              </div>
              <div>
                <label className="label-field" htmlFor="d-avail">Availability</label>
                <input id="d-avail" required className="input-field" value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary w-full">{editingId ? "Save Changes" : "Add Doctor"}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
