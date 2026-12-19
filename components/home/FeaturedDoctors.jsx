"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import api from "@/lib/api";
import DoctorCard from "@/components/DoctorCard";

function CardSkeleton() {
  return <div className="h-80 animate-pulse rounded-2xl bg-slate-100" />;
}

export default function FeaturedDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get("/api/doctors/featured?limit=6")
      .then(({ data }) => setDoctors(data.doctors))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Featured Specialists</h2>
          <p className="mt-2 text-slate-600">
            Top-rated, verified doctors trusted by our patients.
          </p>
        </div>
        <Link
          href="/doctors"
          className="flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
        >
          View all doctors <ArrowRight size={16} />
        </Link>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading &&
          Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
        {!loading && error && (
          <p className="col-span-full rounded-xl bg-red-50 p-4 text-center text-sm text-red-700">
            Could not load doctors right now. Please try again shortly.
          </p>
        )}
        {!loading &&
          !error &&
          doctors.map((doctor) => <DoctorCard key={doctor._id} doctor={doctor} />)}
      </div>
    </section>
  );
}