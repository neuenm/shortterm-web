import { useTranslations } from "next-intl";

type Reason = { title: string; description: string };

// Only what the sections above don't already show: who you'd live with has its own section,
// and the chat is part of "How it works".
const REASON_STYLES = [
  { Icon: CalendarIcon, badge: "bg-primary/15 text-primary" },
  { Icon: NoFeeIcon, badge: "bg-secondary/20 text-secondary" },
  { Icon: BellIcon, badge: "bg-accent/15 text-accent" },
];

export default function WhyShortTermSection() {
  const t = useTranslations("whyShortTerm");
  const reasons = t.raw("reasons") as Reason[];

  return (
    <section className="w-full bg-cream">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-center text-3xl font-extrabold text-ink sm:text-4xl">
          {t("title")}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reasons.map((reason, index) => {
            const { Icon, badge } = REASON_STYLES[index % REASON_STYLES.length];
            return (
              <div
                key={reason.title}
                className="rounded-2xl border border-ink/5 bg-warm-gray p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${badge}`}
                >
                  <Icon />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{reason.title}</h3>
                <p className="mt-2 text-sm text-muted">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function iconProps() {
  return {
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-6 w-6",
    "aria-hidden": true as const,
  };
}

function NoFeeIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M11.5 3.5 20 12l-8 8-8.5-8.5V4h7.5z" />
      <circle cx="8.2" cy="7.8" r="1" fill="currentColor" stroke="none" />
      <path d="M4 4l16 16" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" />
      <path d="M10 20.5a2 2 0 0 0 4 0" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg {...iconProps()}>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <path d="M4 9.5h16M8 3.5v3M16 3.5v3" />
      <path d="M9 13.5l1.6 1.6L15 11.5" />
    </svg>
  );
}
