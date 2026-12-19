"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import api from "@/lib/api";
import DoctorCard from "@/components/DoctorCard";
import Pagination from "@/components/doctors/Pagination";

const LIMIT = 8;

const sortOptions = [
  { value: "rating", label: "Top rated" },
  { value: "fee_asc", label: "Fee: low to high" },
  { value: "fee_desc", label: "Fee: high to low" },
  { value: "experience", label: "Most experienced" },
];

const selectClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

export default function DoctorsExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // filter-এর আসল মান URL থেকে আসে
  const search = searchParams.get("search") || "";
  const department = searchParams.get("department") || "all";
  const location = searchParams.get("location") || "all";
  const minFee = searchParams.get("minFee") || "";
  const maxFee = searchParams.get("maxFee") || "";
  const sort = searchParams.get("sort") || "rating";
  const page = Math.max(parseInt(searchParams.get("page")) || 1, 1);

  // টাইপ করার সময়কার মান (debounce করে URL-এ যায়)
  const [searchInput, setSearchInput] = useState(search);
  const [minInput, setMinInput] = useState(minFee);
  const [maxInput, setMaxInput] = useState(maxFee);

  const [departments, setDepartments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [data, setData] = useState({ doctors: [], total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);

  // URL বদলানোর সাধারণ function
  const updateParams = useCallback(
    (updates) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        const isDefault =
          value === "" ||
          value === null ||
          value === undefined ||
          value === "all" ||
          (key === "sort" && value === "rating") ||
          (key === "page" && Number(value) === 1);
        if (isDefault) params.delete(key);
        else params.set(key, value);
      });

      // page ছাড়া অন্য filter বদলালে প্রথম পেজে ফিরে যাবে
      if (!("page" in updates)) params.delete("page");

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  // department ও শহরের তালিকা (dropdown-এর জন্য)
  useEffect(() => {
    api.get("/api/departments").then(({ data }) => setDepartments(data.departments)).catch(() => {});
    api.get("/api/doctors/locations").then(({ data }) => setLocations(data.locations)).catch(() => {});
  }, []);

  // URL বাইরে থেকে বদলালে (যেমন Clear filters) input-ও মিলিয়ে নাও
  useEffect(() => setSearchInput(search), [search]);
  useEffect(() => setMinInput(minFee), [minFee]);
  useEffect(() => setMaxInput(maxFee), [maxFee]);

  // search ও fee টাইপ করা থামলে ০.৫ সেকেন্ড পর URL আপডেট (debounce)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput.trim() !== search || minInput !== minFee || maxInput !== maxFee) {
        updateParams({ search: searchInput.trim(), minFee: minInput, maxFee: maxInput });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchInput, minInput, maxInput, search, minFee, maxFee, updateParams]);

  // URL বদলালেই server থেকে doctor আনা
  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    api
      .get("/api/doctors", {
        params: { search, department, location, minFee, maxFee, sort, page, limit: LIMIT },
      })
      .then(({ data }) => {
        if (!cancelled) setData(data);
      })
      .catch(() => {
        if (!cancelled) {
          setData({ doctors: [], total: 0, totalPages: 0 });
          toast.error("Could not load doctors. Please try again.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [search, department, location, minFee, maxFee, sort, page]);

  const hasFilters =
    search || department !== "all" || location !== "all" || minFee || maxFee || sort !== "rating";

  const clearFilters = () => {
    setSearchInput("");
    setMinInput("");
    setMaxInput("");
    router.replace(pathname, { scroll: false });
  };

  const goToPage = (p) => {
    updateParams({ page: p });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {/* Filter bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <SlidersHorizontal size={16} className="text-teal-600" /> Filters
          </h2>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-sm font-medium text-red-600 hover:underline"
            >
              <X size={14} /> Clear filters
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <label className="relative sm:col-span-2">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search doctor, specialty, clinic"
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </label>

          <select
            value={department}
            onChange={(e) => updateParams({ department: e.target.value })}
            className={selectClass}
            aria-label="Department"
          >
            <option value="all">All departments</option>
            {departments.map((d) => (
              <option key={d._id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>

          <select
            value={location}
            onChange={(e) => updateParams({ location: e.target.value })}
            className={selectClass}
            aria-label="City"
          >
            <option value="all">All cities</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-1">
            <input
              type="number"
              min="0"
              value={minInput}
              onChange={(e) => setMinInput(e.target.value)}
              placeholder="Min ৳"
              aria-label="Minimum fee"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
            <span className="text-slate-400">-</span>
            <input
              type="number"
              min="0"
              value={maxInput}
              onChange={(e) => setMaxInput(e.target.value)}
              placeholder="Max ৳"
              aria-label="Maximum fee"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className={selectClass}
            aria-label="Sort by"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result count */}
      <p className="mt-6 text-sm text-slate-600">
        {loading ? (
          "Loading doctors..."
        ) : (
          <>
            Showing <span className="font-semibold text-slate-900">{data.doctors.length}</span> of{" "}
            <span className="font-semibold text-slate-900">{data.total}</span>{" "}
            {data.total === 1 ? "specialist" : "specialists"}
          </>
        )}
      </p>

      {/* Results */}
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loading &&
          Array.from({ length: LIMIT }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-100" />
          ))}

        {!loading &&
          data.doctors.map((doctor) => <DoctorCard key={doctor._id} doctor={doctor} />)}
      </div>

      {/* Empty state */}
      {!loading && data.doctors.length === 0 && (
        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <SearchX size={40} className="mx-auto text-slate-400" />
          <h3 className="mt-3 text-lg font-semibold text-slate-900">No specialists found</h3>
          <p className="mt-1 text-sm text-slate-600">
            Try changing your search words or removing some filters.
          </p>
          <button
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Clear filters
          </button>
        </div>
      )}

      {!loading && (
        <Pagination page={page} totalPages={data.totalPages} onChange={goToPage} />
      )}
    </div>
  );
}