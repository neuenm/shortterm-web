"use client";

import { useLayoutEffect, useRef, useState, type SyntheticEvent } from "react";
import Image from "next/image";
import { PhoneFrame } from "@/components/phone-mockup";

export type Step = { title: string; description: string };
export type Mode = "guest" | "host";
export type Screen = { src: string; alt: string };

const MODES: Mode[] = ["guest", "host"];
const STEP_COLORS = ["bg-primary", "bg-secondary", "bg-accent", "bg-success"];

// The visitor picks the guest or the host side, and the phone shows the app screen of the step
// they're on: beside the list on large screens, and on small ones under the step's own text,
// where it opens like an accordion.
export default function HowItWorksSteps({
  modeLabels,
  steps,
  screens,
}: {
  modeLabels: Record<Mode, string>;
  steps: Record<Mode, Step[]>;
  /** One per step, in the same order as `steps`. */
  screens: Record<Mode, Screen[]>;
}) {
  const [mode, setMode] = useState<Mode>("guest");
  const [active, setActive] = useState(0);
  // On small screens the open step's phone sits inside the list, so opening another one
  // moves everything below the old one. The step that was tapped stays where it was on screen.
  const anchor = useRef<{ element: HTMLElement; top: number } | null>(null);

  const select = (index: number) => (event: SyntheticEvent<HTMLElement>) => {
    if (index === active) return;
    const element = event.currentTarget.closest("li");
    if (element) anchor.current = { element, top: element.getBoundingClientRect().top };
    setActive(index);
  };

  useLayoutEffect(() => {
    const held = anchor.current;
    anchor.current = null;
    if (!held) return;
    const shift = held.element.getBoundingClientRect().top - held.top;
    if (shift !== 0) window.scrollBy({ top: shift, behavior: "instant" });
  }, [active]);

  const shown = screens[mode][active];
  // On large screens every screen of both modes stays mounted and stacked, so switching steps
  // or modes only fades between images that have already loaded, instead of flashing.
  const stack = [...new Map(MODES.flatMap((m) => screens[m]).map((s) => [s.src, s])).values()];

  return (
    <div className="mt-10 flex flex-col items-center gap-12">
      <div role="tablist" className="inline-flex rounded-full bg-cream p-1">
        {MODES.map((option) => (
          <button
            key={option}
            type="button"
            role="tab"
            id={`how-it-works-tab-${option}`}
            aria-selected={mode === option}
            aria-controls="how-it-works-steps"
            onClick={() => {
              setMode(option);
              setActive(0);
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              mode === option ? "bg-primary text-cream" : "text-ink hover:text-primary"
            }`}
          >
            {modeLabels[option]}
          </button>
        ))}
      </div>

      <div
        id="how-it-works-steps"
        role="tabpanel"
        aria-labelledby={`how-it-works-tab-${mode}`}
        className="grid w-full grid-cols-1 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-16"
      >
        <ol className="flex flex-col gap-2">
          {steps[mode].map((step, index) => {
            const isActive = index === active;
            return (
              <li
                key={`${mode}-${index}`}
                className={`relative rounded-2xl p-4 transition-colors ${
                  isActive ? "bg-cream" : "hover:bg-cream/50"
                }`}
              >
                <div className="flex gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold text-cream ${STEP_COLORS[index % STEP_COLORS.length]}`}
                  >
                    {index + 1}
                  </span>
                  <div className="flex flex-col gap-1 pt-1.5">
                    <h3 className="text-lg font-bold text-ink">
                      {/* Its ::after covers the whole card, so a click or hover anywhere on
                          the step selects it, while the heading keeps its semantics. */}
                      <button
                        type="button"
                        aria-current={isActive ? "step" : undefined}
                        onClick={select(index)}
                        onMouseEnter={select(index)}
                        onFocus={select(index)}
                        className="text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary"
                      >
                        {step.title}
                      </button>
                    </h3>
                    <p className="text-sm text-muted">{step.description}</p>
                  </div>
                </div>

                {isActive ? (
                  <div className="mt-5 flex justify-center lg:hidden">
                    <PhoneFrame>
                      <Image
                        key={shown.src}
                        src={shown.src}
                        alt={shown.alt}
                        fill
                        sizes="224px"
                        loading="lazy"
                        className="object-cover object-top"
                      />
                    </PhoneFrame>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className="hidden justify-center lg:sticky lg:top-16 lg:flex">
          <PhoneFrame>
            {stack.map((screen) => {
              const isShown = screen.src === shown.src;
              return (
                <Image
                  key={screen.src}
                  src={screen.src}
                  alt={isShown ? screen.alt : ""}
                  aria-hidden={isShown ? undefined : true}
                  fill
                  sizes="224px"
                  loading="lazy"
                  className={`object-cover object-top transition-opacity duration-300 motion-reduce:transition-none ${
                    isShown ? "opacity-100" : "opacity-0"
                  }`}
                />
              );
            })}
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}
