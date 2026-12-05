import { useLocale, useTranslations } from "next-intl";
import HowItWorksSteps, { type Mode, type Screen, type Step } from "@/components/how-it-works-steps";

// The capture each step shows, from public/app-screens/<locale>/ (made by the app repo's
// marketing pipeline, marketing/README.md). Both sides follow the same match: Lucía requests
// Chloe's Newtown room, Chloe chooses her and Lucía confirms (shots 10–17 exist for this).
// The host's match is Jack's, on Chloe's other room: hers plays on first open, not on a tap.
const SCREENS = {
  "10-filters": "filters",
  "02-listing": "listing",
  "04-chat": "chat",
  "09-request": "request",
  "16-guest-chosen": "guestChosen",
  "17-guest-match": "guestMatch",
  "06-reviews": "reviews",
  "11-create-listing": "createListing",
  "12-interested": "interested",
  "15-host-chat": "hostChat",
  "13-host-request": "hostRequest",
  "14-host-chosen": "hostChosen",
  "05-match": "match",
} as const;
type Shot = keyof typeof SCREENS;

const STEP_SHOTS: Record<Mode, Shot[]> = {
  guest: ["10-filters", "02-listing", "04-chat", "09-request", "16-guest-chosen", "17-guest-match", "06-reviews"],
  host: ["11-create-listing", "12-interested", "15-host-chat", "13-host-request", "14-host-chosen", "05-match", "06-reviews"],
};

export default function HowItWorksSection() {
  const t = useTranslations("howItWorks");
  const locale = useLocale();

  const screenFor = (shot: Shot): Screen => ({
    src: `/app-screens/${locale}/${shot}.jpg`,
    alt: t(`screenshotAlt.${SCREENS[shot]}`),
  });
  const screens: Record<Mode, Screen[]> = {
    guest: STEP_SHOTS.guest.map(screenFor),
    host: STEP_SHOTS.host.map(screenFor),
  };

  return (
    <section className="w-full bg-warm-gray">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-muted">{t("subtitle")}</p>
        </div>

        {/* From the second step on, these follow the app's match walkthrough
            (chat.match.info.*), so the landing and the app never describe two different
            flows; the first step adds what comes before it: searching, or publishing. */}
        <HowItWorksSteps
          modeLabels={t.raw("modes") as Record<Mode, string>}
          steps={t.raw("steps") as Record<Mode, Step[]>}
          screens={screens}
        />
      </div>
    </section>
  );
}
