import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./Logo";

interface AuthShellProps {
  heading: string;
  subheading: string;
  altPrompt: string;
  altLabel: string;
  altHref: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function AuthShell({
  heading,
  subheading,
  altPrompt,
  altLabel,
  altHref,
  maxWidthClass = "max-w-md",
  children,
}: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#faf9f6]">
      {/* Subtle architectural backdrop */}
      <div
        className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-blue-200/35 blur-3xl"
        aria-hidden="true"
      />

      {/* Top Minimal Header */}
      <header className="relative z-10 flex items-center justify-between px-4 py-5 sm:px-8">
        <Logo />

        <p className="text-sm text-slate-600">
          <span className="hidden sm:inline">{altPrompt} </span>
          <Link
            href={altHref}
            className="font-semibold text-blue-700 transition-colors hover:text-blue-800 hover:underline"
          >
            {altLabel}
          </Link>
        </p>
      </header>

      {/* Centered Auth Card */}
      <main
        id="main-content"
        className="relative z-10 flex flex-1 items-center justify-center px-4 pb-14 pt-4 sm:px-8"
      >
        <div className={`w-full ${maxWidthClass}`}>
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              ← Back to StayFix Home
            </Link>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {heading}
          </h1>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{subheading}</p>

          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
