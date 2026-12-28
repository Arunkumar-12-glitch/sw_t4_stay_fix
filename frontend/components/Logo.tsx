import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  href?: string;
}

export function Logo({ variant = "dark", href = "/" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      aria-label="StayFix Home"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
          isLight
            ? "bg-white p-1 shadow-lg shadow-blue-950/40"
            : ""
        }`}
      >
        <Image
          src="/images/stayfix-icon.png"
          alt="StayFix logo"
          width={40}
          height={40}
          priority
          unoptimized
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[19px] font-bold tracking-tight ${
            isLight ? "text-white" : "text-slate-900"
          }`}
        >
          Stay<span className={isLight ? "text-blue-400" : "text-blue-700"}>Fix</span>
        </span>
      </span>
    </Link>
  );
}
