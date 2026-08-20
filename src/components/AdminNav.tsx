"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, Stethoscope, CalendarCheck2, Settings, LogOut, ActivitySquare } from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck2 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col gap-1 border-b border-slate-200 bg-white p-4 sm:h-screen sm:w-60 sm:shrink-0 sm:border-b-0 sm:border-r">
      <div className="mb-4 flex items-center gap-2 px-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue text-white">
          <ActivitySquare className="h-5 w-5" />
        </span>
        <span className="text-sm font-bold text-brand-deep">Admin Panel</span>
      </div>

      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
            pathname === link.href ? "bg-brand-blue/10 text-brand-blue" : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <link.icon className="h-4 w-4" /> {link.label}
        </Link>
      ))}

      <button
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
        className="mt-4 flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-pulse-red hover:bg-pulse-red/10"
      >
        <LogOut className="h-4 w-4" /> Sign Out
      </button>
    </aside>
  );
}
