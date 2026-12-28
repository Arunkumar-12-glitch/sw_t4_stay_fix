import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  WrenchIcon,
} from "./Icons";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-[#0a122a]">
      {/* Atmospheric Royal Blue Glows & Perspective Grid */}
      <div
        className="bg-dark-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-36 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/30 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-[90px]"
        aria-hidden="true"
      />

      {/* Centered Hero Copy */}
      <div className="relative mx-auto max-w-4xl px-5 pb-20 pt-28 text-center sm:px-8 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/25 bg-blue-500/10 py-1.5 pl-2 pr-4 text-xs font-semibold text-blue-100 backdrop-blur-md">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white p-0.5 shadow-sm">
            <Image
              src="/images/stayfix-icon.png"
              alt=""
              width={20}
              height={20}
              unoptimized
              className="h-full w-full object-contain"
            />
          </span>
          <span>Centralized Hostel Maintenance Platform</span>
        </div>

        <h1 className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
          Fix hostel issues{" "}
          <span className="bg-gradient-to-r from-blue-300 via-blue-400 to-sky-300 bg-clip-text text-transparent">
            before they pile up.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          One calm workspace where residents log room repairs in seconds and
          hostel operators move every ticket from{" "}
          <span className="font-semibold text-white">Open</span> to{" "}
          <span className="font-semibold text-white">Resolved</span> — no more
          buried WhatsApp messages.
        </p>

        {/* Centered CTA Group */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/signup"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:bg-blue-500 active:scale-[0.99] sm:w-auto"
          >
            Get Started Free
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 sm:w-auto"
          >
            Login to StayFix
          </Link>
        </div>

        {/* Minimal Inline Highlights */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300/90 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircleIcon className="h-4 w-4 text-blue-400" />
            3-stage status tracking
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="h-4 w-4 text-blue-400" />
            Instant room ticket IDs
          </span>
          <span className="inline-flex items-center gap-1.5">
            <WrenchIcon className="h-4 w-4 text-blue-400" />
            Persistent PostgreSQL records
          </span>
        </div>
      </div>
    </section>
  );
}
