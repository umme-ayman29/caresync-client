"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Search, ShieldCheck, Video, Sparkles } from "lucide-react";
import api from "@/lib/api";

const highlights = [
  { icon: ShieldCheck, text: "Verified specialists" },
  { icon: Video, text: "Online & in-person visits" },
  { icon: Sparkles, text: "AI health guidance" },
];

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    api
      .get("/api/doctors/locations")
      .then(({ data }) => setLocations(data.locations))
      .catch(() => setLocations([]));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    if (city) params.set("location", city);
    router.push(`/doctors${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-sky-50">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
            <ShieldCheck size={14} /> Trusted by thousands of patients
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Find the right specialist.{" "}
            <span className="text-teal-600">Book in minutes.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            Search verified doctors by specialty or city, pick a time that suits
            you, pay securely and consult in person or over video.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg sm:flex-row"
          >
            <label className="flex flex-1 items-center gap-2 px-3">
              <Search size={18} className="shrink-0 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Specialty or doctor name"
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
              />
            </label>
            <label className="flex items-center gap-2 border-t border-slate-100 px-3 sm:w-48 sm:border-l sm:border-t-0">
              <MapPin size={18} className="shrink-0 text-slate-400" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-transparent py-3 text-sm text-slate-700 outline-none"
              >
                <option value="">All cities</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Search
            </button>
          </form>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon size={16} className="text-teal-600" /> {text}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: animated cards */}
        <div className="relative mx-auto hidden h-[380px] w-full max-w-md lg:block">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-4 top-4 w-72 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
              Upcoming consultation
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">Cardiology</p>
            <p className="text-sm text-slate-600">Video call, 10:30 AM</p>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-teal-50 px-3 py-2 text-sm">
              <span className="text-slate-600">Status</span>
              <span className="font-semibold text-teal-700">Confirmed</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-0 w-64 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
              Patient satisfaction
            </p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">98.4%</p>
            <p className="text-sm text-slate-600">based on completed visits</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}