"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Baby,
  Bone,
  Brain,
  HeartPulse,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import api from "@/lib/api";

// DB-তে icon-এর নাম আছে, এখানে component-এর সাথে মেলানো হয়
const iconMap = { HeartPulse, Brain, Baby, Sparkles, Bone, Stethoscope };

export default function DepartmentsSection() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/departments")
      .then(({ data }) => setDepartments(data.departments))
      .catch(() => setDepartments([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900">Browse by Department</h2>
          <p className="mt-2 text-slate-600">
            Choose a specialty to see available doctors.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading &&
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-40 animate-pulse rounded-2xl bg-slate-100" />
            ))}

          {!loading &&
            departments.map((dept) => {
              const Icon = iconMap[dept.icon] || Stethoscope;
              return (
                <Link
                  key={dept._id}
                  href={`/doctors?department=${encodeURIComponent(dept.name)}`}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition group-hover:bg-teal-600 group-hover:text-white">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{dept.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{dept.description}</p>
                  <p className="mt-auto pt-4 text-sm font-medium text-teal-700">
                    {dept.doctorCount} {dept.doctorCount === 1 ? "doctor" : "doctors"} available
                  </p>
                </Link>
              );
            })}
        </div>
      </div>
    </section>
  );
}