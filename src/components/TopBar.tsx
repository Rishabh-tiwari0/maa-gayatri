import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export function TopBar() {
  return (
    <div className="hidden bg-brand-deep text-white md:block">
      <div className="container-page flex items-center justify-between py-2 text-xs">
        <div className="flex items-center gap-6">
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-care-teal">
            <Phone className="h-3.5 w-3.5" /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-care-teal">
            <Mail className="h-3.5 w-3.5" /> {site.email}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-care-teal"
          >
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Us
          </a>
          <Link href="/careers" className="hover:text-care-teal">
            Careers
          </Link>
          <Link href="/admin/login" className="hover:text-care-teal">
            Admin
          </Link>
        </div>
      </div>
    </div>
  );
}
