import { Suspense } from "react";
import DoctorsExplorer from "@/components/doctors/DoctorsExplorer";

export const metadata = {
  title: "Find Specialists",
  description:
    "Search verified doctors by specialty, city and consultation fee, then book your appointment on CareSync.",
};

export default function DoctorsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Find Specialists</h1>
        <p className="mt-2 text-slate-600">
          Browse verified doctors, compare fees and book the time that suits you.
        </p>
      </div>

      <Suspense
        fallback={<div className="h-40 animate-pulse rounded-2xl bg-slate-100" />}
      >
        <DoctorsExplorer />
      </Suspense>
    </section>
  );
}