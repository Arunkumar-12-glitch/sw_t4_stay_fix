import {
  ClipboardListIcon,
  ShieldCheckIcon,
  LayersIcon,
  DatabaseIcon,
  KeyboardIcon,
  ZapIcon,
} from "./Icons";

const features = [
  {
    title: "Structured Complaint Forms",
    description:
      "Capture resident name, room number, category, and clear issue descriptions every time — zero ambiguous messages.",
    icon: ClipboardListIcon,
    span: "md:col-span-2 lg:col-span-2",
    highlight: true,
    chips: ["Plumbing", "Electrical", "Wi-Fi", "Furniture", "Housekeeping", "HVAC"],
  },
  {
    title: "Strict Input Validation",
    description:
      "Prevents blank fields and rejects invalid status updates with clear, field-level error messages for every user.",
    icon: ShieldCheckIcon,
    span: "",
    highlight: false,
  },
  {
    title: "Clean 3-Stage Lifecycle",
    description:
      "Filter and view every ticket across Open, In Progress, and Resolved states with instant visual clarity.",
    icon: LayersIcon,
    span: "",
    highlight: false,
  },
  {
    title: "Persistent Storage",
    description:
      "Every complaint record is backed by PostgreSQL with Docker volume persistence so no issue vanishes after a restart.",
    icon: DatabaseIcon,
    span: "",
    highlight: false,
  },
  {
    title: "Built for Keyboard Users",
    description:
      "Logical tab order, visible focus indicators, and mouse-free form submission make StayFix accessible to every resident.",
    icon: KeyboardIcon,
    span: "",
    highlight: false,
  },
  {
    title: "Single Reliable Entry Point",
    description:
      "Nginx reverse-proxies the interface and API behind one clean URL, with automated health checks verifying every service.",
    icon: ZapIcon,
    span: "md:col-span-2 lg:col-span-2",
    highlight: false,
    meta: "frontend  •  backend  •  postgresql  •  nginx",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 border-b border-stone-200/80 bg-[#faf9f6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Features
            </p>
            <h2
              id="features-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              Everything a hostel needs — nothing it doesn&apos;t
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Focused on reliable complaint submission, transparent tracking, and
            dependable operations without bloated dashboards.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                  feature.highlight
                    ? "border-blue-200/90 bg-white shadow-sm hover:border-blue-300 hover:shadow-md"
                    : "border-stone-200 bg-white hover:border-stone-300 hover:shadow-md hover:shadow-slate-900/5"
                } ${feature.span}`}
              >
                <div>
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      feature.highlight
                        ? "bg-blue-700 text-white"
                        : "bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>

                {feature.chips && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {feature.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-stone-200 bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}

                {feature.meta && (
                  <div className="mt-5 border-t border-stone-100 pt-4">
                    <span className="font-mono text-xs text-slate-500">
                      {feature.meta}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
