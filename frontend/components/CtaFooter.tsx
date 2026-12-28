import Link from "next/link";
import { Logo } from "./Logo";
import { ArrowRightIcon } from "./Icons";

export function CtaFooter() {
  return (
    <footer className="bg-[#0a122a] text-slate-300">
      {/* Closing CTA Banner */}
      <div className="relative overflow-hidden border-b border-white/10">
        <div
          className="bg-dark-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Stop chasing repairs in group chats.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Create your StayFix account to submit maintenance complaints, track
              every repair status, and keep your hostel running smoothly.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all hover:bg-blue-500"
            >
              Sign Up Now
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/35 hover:bg-white/10"
            >
              Login
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Centralized hostel complaint tracking system built to make
              maintenance reporting simple, transparent, and dependable.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="#features" className="text-slate-300 transition-colors hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="text-slate-300 transition-colors hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#customers" className="text-slate-300 transition-colors hover:text-white">
                  Customers
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-slate-300 transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/login" className="text-slate-300 transition-colors hover:text-white">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-slate-300 transition-colors hover:text-white">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link href="/signup?role=resident" className="text-slate-300 transition-colors hover:text-white">
                  Resident Access
                </Link>
              </li>
              <li>
                <Link href="/signup?role=operator" className="text-slate-300 transition-colors hover:text-white">
                  Operator Access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 StayFix. Hostel Complaint Tracking System.</p>
          <p>Built by Team 04 · Next.js, Express, PostgreSQL &amp; Docker</p>
        </div>
      </div>
    </footer>
  );
}
