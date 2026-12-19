"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  HeartPulse,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  CalendarCheck,
  UserCog,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Specialists" },
  { href: "/departments", label: "Clinics & Departments" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Health Assistant" },
];

// role অনুযায়ী dashboard ও দ্বিতীয় লিংক
const roleConfig = {
  admin: {
    label: "Admin",
    badge: "bg-purple-100 text-purple-700",
    dashboard: "/dashboard/admin",
    secondHref: "/dashboard/admin/doctors",
    secondLabel: "Doctor Verification",
  },
  operator: {
    label: "Doctor",
    badge: "bg-teal-100 text-teal-700",
    dashboard: "/dashboard/operator",
    secondHref: "/dashboard/operator/patients",
    secondLabel: "Schedule Queue",
  },
  user: {
    label: "Patient",
    badge: "bg-blue-100 text-blue-700",
    dashboard: "/dashboard/patient",
    secondHref: "/dashboard/patient/appointments",
    secondLabel: "My Appointments",
  },
};

function Avatar({ user, size = "h-9 w-9" }) {
  return user?.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={user.image}
      alt={user.name}
      className={`${size} rounded-full object-cover ring-2 ring-teal-100`}
    />
  ) : (
    <span
      className={`${size} flex items-center justify-center rounded-full bg-teal-600 text-sm font-semibold text-white`}
    >
      {user?.name?.charAt(0).toUpperCase()}
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // dropdown-এর বাইরে click করলে বন্ধ
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeAll = () => {
    setMobileOpen(false);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    closeAll();
    logout();
  };

  const config = user ? roleConfig[user.role] || roleConfig.user : null;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" onClick={closeAll} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
            <HeartPulse size={20} />
          </span>
          <span className="text-xl font-bold text-slate-900">
            Care<span className="text-teal-600">Sync</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {loading ? (
            <div className="hidden h-9 w-32 animate-pulse rounded-lg bg-slate-100 lg:block" />
          ) : user ? (
            <div className="relative hidden lg:block" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-100"
              >
                <Avatar user={user} />
                <span className="text-left leading-tight">
                  <span className="block max-w-32 truncate text-sm font-semibold text-slate-900">
                    {user.name}
                  </span>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${config.badge}`}
                  >
                    {config.label}
                  </span>
                </span>
                <ChevronDown size={16} className="text-slate-500" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                  <Link
                    href={config.dashboard}
                    onClick={closeAll}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <Link
                    href={config.secondHref}
                    onClick={closeAll}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <CalendarCheck size={16} /> {config.secondLabel}
                  </Link>
                  <Link
                    href="/profile"
                    onClick={closeAll}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <UserCog size={16} /> Profile Settings
                  </Link>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              <Link
                href="/login"
                className="rounded-lg border border-teal-600 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 lg:hidden">
          <ul className="space-y-1 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeAll}
                  className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                    isActive(link.href)
                      ? "bg-teal-50 text-teal-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-slate-100 pt-3">
            {loading ? null : user ? (
              <div className="space-y-1">
                <div className="mb-2 flex items-center gap-3 px-3">
                  <Avatar user={user} size="h-10 w-10" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${config.badge}`}
                    >
                      {config.label}
                    </span>
                  </div>
                </div>
                <Link href={config.dashboard} onClick={closeAll} className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <Link href={config.secondHref} onClick={closeAll} className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
                  <CalendarCheck size={16} /> {config.secondLabel}
                </Link>
                <Link href="/profile" onClick={closeAll} className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
                  <UserCog size={16} /> Profile Settings
                </Link>
                <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-50">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" onClick={closeAll} className="flex-1 rounded-lg border border-teal-600 py-2.5 text-center text-sm font-semibold text-teal-700">
                  Login
                </Link>
                <Link href="/register" onClick={closeAll} className="flex-1 rounded-lg bg-teal-600 py-2.5 text-center text-sm font-semibold text-white">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}