import { useLocale, useTranslations } from "next-intl";
import PhoneMockup from "@/components/phone-mockup";

type Point = { title: string; description: string };

const POINT_ICONS = [SparklesIcon, ProfileIcon, StarIcon];

// What sets ShortTerm apart, shown rather than told: who lives in the house and what you have
// in common with them (03-household), and the person behind the room (06a-host-profile).
export default function HousematesSection() {
  const t = useTranslations("housemates");
  const locale = useLocale();
  const points = t.raw("points") as Point[];

  return (
    <section className="w-full overflow-hidden bg-ink">
      <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 py-20 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-xl">
          <h2 className="text-3xl font-extrabold text-cream sm:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-cream/70">{t("subtitle")}</p>

          <ul className="mt-10 flex flex-col gap-6">
            {points.map((point, index) => {
              const Icon = POINT_ICONS[index % POINT_ICONS.length];
              return (
                <li key={point.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
                    <Icon />
                  </span>
                  <div>
                    <h3 className="font-bold text-cream">{point.title}</h3>
                    <p className="mt-1 text-sm text-cream/70">{point.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-start justify-center gap-4 sm:gap-6">
          <PhoneMockup
            size="responsive"
            src={`/app-screens/${locale}/03-household.jpg`}
            alt={t("screenshotAlt.household")}
          />
          <PhoneMockup
            size="responsive"
            src={`/app-screens/${locale}/06a-host-profile.jpg`}
            alt={t("screenshotAlt.profile")}
            className="mt-12 sm:mt-16"
          />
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

function SparklesIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M10 3.5l1.6 4.4 4.4 1.6-4.4 1.6L10 15.5l-1.6-4.4L4 9.5l4.4-1.6z" />
      <path d="M18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2-2.2-.8 2.2-.8z" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg {...iconProps()}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <circle cx="9" cy="10.5" r="2.2" />
      <path d="M5.8 16.2c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4" />
      <path d="M14.5 9.5h3.5M14.5 13h3.5" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg {...iconProps()}>
      <path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" />
    </svg>
  );
}
