import Link from "next/link";
import { BadgeCheck, Briefcase, MapPin, Star } from "lucide-react";

export default function DoctorCard({ doctor }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-teal-100"
        />
        <div className="min-w-0">
          <h3 className="flex items-center gap-1 text-base font-semibold text-slate-900">
            <span className="truncate">{doctor.name}</span>
            <BadgeCheck size={16} className="shrink-0 text-teal-600" />
          </h3>
          <p className="text-sm font-medium text-teal-700">{doctor.specialty}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="font-semibold text-slate-700">{doctor.rating}</span>
            ({doctor.reviewCount} reviews)
          </p>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {doctor.bio}
      </p>

      <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
        <li className="flex items-center gap-2">
          <MapPin size={15} className="shrink-0 text-slate-400" />
          <span className="truncate">{doctor.clinic}, {doctor.location}</span>
        </li>
        <li className="flex items-center gap-2">
          <Briefcase size={15} className="shrink-0 text-slate-400" />
          {doctor.experience} years experience
        </li>
      </ul>

      {/* mt-auto: নিচের অংশ সবসময় card-এর তলায় থাকে, তাই সব card সমান উচ্চতার */}
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-500">Consultation fee</p>
          <p className="text-lg font-bold text-slate-900">৳{doctor.fee}</p>
        </div>
        <Link
          href={`/doctors/${doctor._id}`}
          className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}