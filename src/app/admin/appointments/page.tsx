"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/AdminNav";

type Appointment = {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  appointmentDate: string;
  status: "pending" | "confirmed" | "cancelled";
  doctor: { name: string; specialization: string };
};

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-care-green/15 text-care-green",
  cancelled: "bg-pulse-red/10 text-pulse-red",
};

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/appointments");
    if (res.ok) {
      const data = await res.json();
      setAppointments(data.appointments);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: Appointment["status"]) {
    setUpdatingId(id);
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    }
    setUpdatingId(null);
  }

  return (
    <div className="flex flex-col sm:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 sm:p-10">
        <h1 className="text-2xl font-bold text-brand-deep">Appointments</h1>
        <p className="mt-1 text-sm text-slate-500">Review requests and update their status.</p>

        <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Patient</th>
                <th className="px-5 py-3">Doctor</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-slate-400">Loading…</td>
                </tr>
              )}
              {!loading && appointments.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-slate-400">No appointments yet.</td>
                </tr>
              )}
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td className="px-5 py-3 font-medium text-brand-deep">{a.patientName}</td>
                  <td className="px-5 py-3">{a.doctor?.name} <span className="text-slate-400">({a.doctor?.specialization})</span></td>
                  <td className="px-5 py-3 text-slate-500">{new Date(a.appointmentDate).toLocaleDateString()}</td>
                  <td className="px-5 py-3 text-slate-500">{a.patientPhone}</td>
                  <td className="px-5 py-3">
                    <select
                      value={a.status}
                      disabled={updatingId === a.id}
                      onChange={(e) => updateStatus(a.id, e.target.value as Appointment["status"])}
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold ${statusStyles[a.status]}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
