import Image from "next/image";
import Link from "next/link";
import { Clock, Phone } from "lucide-react";
import type { Doctor } from "@/data/doctors";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className="card flex flex-col">
      <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl bg-slate-100">
        <Image src={doctor.photoUrl} alt={doctor.name} fill sizes="300px" className="object-cover" />
      </div>
      <h3 className="text-base font-bold text-brand-deep">{doctor.name}</h3>
      <p className="text-sm font-medium text-care-teal">{doctor.specialization}</p>
      <p className="mt-2 text-sm text-slate-600">{doctor.bio}</p>
      <div className="mt-4 space-y-1.5 text-xs text-slate-500">
        <p className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" /> {doctor.availability}
        </p>
        <p className="flex items-center gap-1.5">
          <Phone className="h-3.5 w-3.5" /> {doctor.contact}
        </p>
      </div>
      <Link
        href={`/appointment?doctor=${doctor.id}`}
        className="btn-primary mt-5 !py-2.5 text-xs"
      >
        Book Appointment
      </Link>
    </div>
  );
}
