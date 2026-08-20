import Link from "next/link";
import { ActivitySquare, MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { site, navLinks } from "@/lib/site";

const services = [
  "Trauma & Emergency",
  "Cardiology",
  "Orthopedics",
  "Neurology",
  "Health Checkup Packages",
  "24x7 Pharmacy",
];

export function Footer() {
  return (
    <footer className="bg-brand-deep text-slate-200">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-care-teal text-white">
              <ActivitySquare className="h-6 w-6" />
            </span>
            <span className="text-base font-bold text-white">Maa Gayatri Hospital</span>
          </div>
          <p className="mt-4 text-sm text-slate-400">
            A multi-speciality hospital and Level II trauma centre serving the region since{" "}
            {site.since}, built around one promise: care that reaches you fast, and treats you well.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={site.social.facebook} className="rounded-full bg-white/10 p-2 hover:bg-care-teal" aria-label="Facebook">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={site.social.instagram} className="rounded-full bg-white/10 p-2 hover:bg-care-teal" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={site.social.twitter} className="rounded-full bg-white/10 p-2 hover:bg-care-teal" aria-label="Twitter">
              <Twitter className="h-4 w-4" />
            </a>
            <a href={site.social.youtube} className="rounded-full bg-white/10 p-2 hover:bg-care-teal" aria-label="YouTube">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-400 hover:text-care-teal">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s} className="text-slate-400">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-care-teal" /> {site.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-care-teal" /> {site.phone}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-care-teal" /> {site.email}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-page text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
