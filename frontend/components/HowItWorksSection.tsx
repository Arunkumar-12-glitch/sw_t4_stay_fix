import { ClipboardListIcon, ClockIcon, CheckCircleIcon } from "./Icons";

const steps = [
  {
    step: "01",
    title: "Submit in under a minute",
    description:
      "Residents enter their name, room number, maintenance category, and a short description. Built-in validation catches missing fields before submission.",
    icon: ClipboardListIcon,
    accent: "bg-amber-50 text-amber-700 border-amber-200",
    tag: "Status: Open",
  },
  {
    step: "02",
    title: "Operators review & prioritize",
    description:
      "Every complaint lands in one structured board instead of scattered chats. Hostel staff immediately see which rooms need urgent attention.",
    icon: ClockIcon,
    accent: "bg-sky-50 text-sky-700 border-sky-200",
    tag: "Status: In Progress",
  },
  {
    step: "03",
    title: "Track through resolution",
    description:
      "As repairs finish, operators mark tickets Resolved. Residents check live status anytime — no more repeating the same complaint twice.",
    icon: CheckCircleIcon,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    tag: "Status: Resolved",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-b border-stone-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            From broken tap to verified fix in three clear steps
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            StayFix keeps the workflow intentionally simple so residents report
            faster and hostel teams close maintenance tickets without guesswork.
          </p>
        </div>

        <div className="relative mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
          {/* Connector line on desktop */}
          <div
            className="pointer-events-none absolute left-16 right-16 top-12 hidden h-px bg-gradient-to-r from-amber-200 via-sky-200 to-emerald-200 md:block"
            aria-hidden="true"
          />

          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-stone-200 bg-[#faf9f6] p-7 transition-all hover:border-stone-300 hover:shadow-md hover:shadow-slate-900/5"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-stone-300">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-stone-200/80 pt-4">
                  <span className="font-mono text-xs font-medium text-slate-500">
                    {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
