"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ActivitySquare, PhoneCall } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur shadow-sm">
      <div className="container-page flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white">
            <ActivitySquare className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold text-brand-deep">
              Maa Gayatri Hospital
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wide text-care-teal">
              &amp; Trauma Centre
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-brand-blue ${
                pathname === link.href ? "text-brand-blue" : "text-slate-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.emergencyPhone.replace(/\s/g, "")}`}
            className="btn-emergency !py-2.5 !px-4 text-xs"
          >
            <PhoneCall className="h-4 w-4" /> Emergency
          </a>
          <Link
            href="/appointment"
            className="btn-primary !py-2.5 !px-4 text-xs"
          >
            Book Appointment
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-brand-deep lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  pathname === link.href
                    ? "bg-brand-blue/10 text-brand-blue"
                    : "text-slate-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 ml-3 flex gap-3 px-3">
              <a
                href={`tel:${site.emergencyPhone.replace(/\s/g, "")}`}
                className="btn-emergency flex-1 !py-2.5 text-xs"
              >
                Emergency
              </a>
              <Link
                href="/appointment"
                className="btn-primary flex-1 !py-2.5 text-xs"
                onClick={() => setOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
