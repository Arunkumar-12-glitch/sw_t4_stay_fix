import Link from "next/link";
import { ArrowRightIcon, BuildingIcon, CheckCircleIcon, UsersIcon } from "./Icons";

const surveyStats = [
  {
    value: "10 / 15",
    label: "Residents waited over 3 days",
    detail: "Before informal complaints received any response in our initial survey.",
  },
  {
    value: "7 / 15",
    label: "Had to repeat complaints",
    detail: "Because WhatsApp threads moved on before staff acted on them.",
  },
  {
    value: "4 days",
    label: "Average reported repair time",
    detail: "StayFix replaces manual follow-ups with one trackable queue.",
  },
];

const stories = [
  {
    quote:
      "I used to message the hostel group twice a week about our corridor Wi-Fi. With a ticket ID and live status, I know right away when it's actually being looked at.",
    name: "Hostel Resident",
    role: "Block B • Everyday Reporting",
    initials: "HR",
    tone: "bg-blue-100 text-blue-800",
  },
  {
    quote:
      "Instead of scrolling through dozens of chats before morning rounds, I open one list, see every Open complaint by room number, and update statuses as repairs finish.",
    name: "Hostel Operator",
    role: "Block C • Maintenance Tracking",
    initials: "HO",
    tone: "bg-slate-200 text-slate-800",
  },
  {
    quote:
      "Roommates can finally check whether an electrical or plumbing issue has already been logged instead of flooding staff with duplicate messages.",
    name: "Floor Representative",
    role: "Block A • Student Coordinator",
    initials: "FR",
    tone: "bg-amber-100 text-amber-800",
  },
];

const residentPoints = [
  "Submit maintenance complaints with room & category details",
  "Receive instant validation and clear submission confirmation",
  "Check live status across Open, In Progress, and Resolved",
];

const operatorPoints = [
  "See every reported hostel issue in one centralized board",
  "Filter queues quickly to spot urgent pending maintenance",
  "Update repair status permanently backed by PostgreSQL",
];

export function CustomersSection() {
  return (
    <section
      id="customers"
      aria-labelledby="customers-heading"
      className="scroll-mt-20 border-b border-stone-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
            Customers &amp; Residents
          </p>
          <h2
            id="customers-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            Built around real hostel pain points
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Findings from our initial survey of 15 hostel residents shaped every
            screen of StayFix — serving both residents who report issues and
            operators who resolve them.
          </p>
        </div>

        {/* Survey Stats Strip */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {surveyStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-stone-200 bg-[#faf9f6] p-6"
            >
              <p className="font-mono text-3xl font-bold tracking-tight text-blue-800 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {stat.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Two-Audience Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#faf9f6] p-7 sm:p-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
                <UsersIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                For Hostel Residents
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Log maintenance issues once and stay informed without chasing
                messages across group chats.
              </p>

              <ul className="mt-6 space-y-3">
                {residentPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/signup?role=resident"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-800"
              >
                Sign Up as Resident
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0a122a] p-7 text-white sm:p-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/30">
                <BuildingIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
                For Hostel Operators
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Organize every repair request by room and status so nothing slips
                through the cracks during busy weeks.
              </p>

              <ul className="mt-6 space-y-3">
                {operatorPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/signup?role=operator"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-stone-100"
              >
                Sign Up as Operator
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Representative Voices */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {stories.map((story) => (
            <figure
              key={story.name}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6"
            >
              <blockquote className="text-sm leading-relaxed text-slate-700">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${story.tone}`}
                >
                  {story.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {story.name}
                  </p>
                  <p className="text-xs text-slate-500">{story.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
