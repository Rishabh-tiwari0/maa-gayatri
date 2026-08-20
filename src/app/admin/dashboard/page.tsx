import { Stethoscope, CalendarCheck2, MessagesSquare } from "lucide-react";
import { AdminNav } from "@/components/AdminNav";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [doctorCount, appointmentCount, recentEnquiries] = await Promise.all([
    prisma.doctor.count(),
    prisma.appointment.count(),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const cards = [
    { label: "Total Doctors", value: doctorCount, icon: Stethoscope, color: "text-brand-blue bg-brand-blue/10" },
    { label: "Total Appointments", value: appointmentCount, icon: CalendarCheck2, color: "text-care-teal bg-care-teal/10" },
    { label: "Recent Enquiries", value: recentEnquiries.length, icon: MessagesSquare, color: "text-pulse-red bg-pulse-red/10" },
  ];

  return (
    <div className="flex flex-col sm:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 sm:p-10">
        <h1 className="text-2xl font-bold text-brand-deep">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">An overview of hospital activity.</p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {cards.map((c) => (
            <div key={c.label} className="card">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${c.color}`}>
                <c.icon className="h-6 w-6" />
              </span>
              <p className="mt-4 text-3xl font-extrabold text-brand-deep">{c.value}</p>
              <p className="text-sm text-slate-500">{c.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-bold text-brand-deep">Recent Enquiries</h2>
          <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-5 py-3">Contact</th>
                  <th className="px-5 py-3">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentEnquiries.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-6 text-center text-slate-400">
                      No enquiries yet.
                    </td>
                  </tr>
                )}
                {recentEnquiries.map((e) => (
                  <tr key={e.id}>
                    <td className="px-5 py-3 font-medium text-brand-deep">{e.name}</td>
                    <td className="px-5 py-3">{e.subject}</td>
                    <td className="px-5 py-3 text-slate-500">{e.email}</td>
                    <td className="px-5 py-3 text-slate-500">{new Date(e.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
