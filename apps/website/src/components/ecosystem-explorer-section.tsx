"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { ECOSYSTEM_EXPERIENCES } from "../data/homepage";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ScissorsIcon,
  ShoppingBagIcon,
  SirenIcon,
  SparkHeartIcon,
  StethoscopeIcon,
} from "./icons";
import { SectionShell } from "./section-shell";

function ExperienceIcon({
  id,
  className = "h-5 w-5",
}: {
  id: (typeof ECOSYSTEM_EXPERIENCES)[number]["id"];
  className?: string;
}) {
  switch (id) {
    case "rescue":
      return <SirenIcon className={className} />;
    case "veterinary":
      return <StethoscopeIcon className={className} />;
    case "experts":
      return <SparkHeartIcon className={className} />;
    case "grooming":
      return <ScissorsIcon className={className} />;
    case "marketplace":
      return <ShoppingBagIcon className={className} />;
  }
}

export function EcosystemExplorerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const desktopTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function handleSelect(event: Event) {
      const customEvent = event as CustomEvent<number>;
      if (
        typeof customEvent.detail === "number" &&
        customEvent.detail >= 0 &&
        customEvent.detail < ECOSYSTEM_EXPERIENCES.length
      ) {
        setActiveIndex(customEvent.detail);
      }
    }
    window.addEventListener("aumoha:select-service", handleSelect);
    return () =>
      window.removeEventListener("aumoha:select-service", handleSelect);
  }, []);

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
    isMobile: boolean,
  ) {
    const count = ECOSYSTEM_EXPERIENCES.length;
    let nextIdx: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      const refs = isMobile ? mobileTabRefs.current : desktopTabRefs.current;
      refs[nextIdx]?.focus();
    }
  }

  const current =
    ECOSYSTEM_EXPERIENCES[activeIndex] ?? ECOSYSTEM_EXPERIENCES[0];

  return (
    <SectionShell id="services" tone="porcelain">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6735] uppercase">
            The Ecosystem
          </p>
          <h2 className="font-editorial mt-2 text-[34px] leading-[1.08] tracking-[-0.015em] text-[#201E1B] sm:text-[44px]">
            One connected platform.
            <br />
            Every layer of animal care.
          </h2>
        </div>
        <p className="max-w-md text-[15.5px] leading-[1.65] text-[#59544C]">
          Explore how AuMoha brings together emergency reporting, clinical
          veterinary support, specialist care, daily services, and essentials.
        </p>
      </div>

      {/* Mobile & Tablet Horizontal Pill Selector */}
      <div
        role="tablist"
        aria-label="AuMoha ecosystem layers"
        className="-mx-5 mt-7 flex gap-2 overflow-x-auto px-5 pb-2 lg:hidden"
      >
        {ECOSYSTEM_EXPERIENCES.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                mobileTabRefs.current[idx] = el;
              }}
              id={`mobile-service-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="ecosystem-detail-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx, true)}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32] ${
                isSelected
                  ? "border-[#343C32] bg-[#343C32] text-white"
                  : "border-[#DED7C9] bg-[#FCFBF8] text-[#201E1B] hover:border-[#CEC5B6]"
              }`}
            >
              <ExperienceIcon
                id={item.id}
                className={`h-4 w-4 ${
                  isSelected
                    ? "text-[#F0D6A5]"
                    : item.id === "rescue"
                      ? "text-[#B83D30]"
                      : "text-[#343C32]"
                }`}
              />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-8 lg:mt-11 lg:grid-cols-[0.86fr_1.14fr] lg:items-start lg:gap-10">
        {/* Desktop Vertical Index */}
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="AuMoha ecosystem services"
          className="hidden divide-y divide-[#E5DFD3] border-y border-[#E5DFD3] lg:block"
        >
          {ECOSYSTEM_EXPERIENCES.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  desktopTabRefs.current[idx] = el;
                }}
                id={`desktop-service-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="ecosystem-detail-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx, false)}
                className={`flex min-h-[78px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32] ${
                  isSelected
                    ? "border-l-[3px] border-l-[#343C32] bg-[#FCFBF8]"
                    : "bg-[#F7F5F0] hover:bg-[#FCFBF8]/70"
                }`}
              >
                <span className="flex items-center gap-4">
                  <span
                    className={`font-editorial text-xl tabular-nums ${
                      isSelected ? "text-[#343C32]" : "text-[#8C6735]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold text-[#201E1B]">
                      {item.shortLabel}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-[#59544C]">
                      {item.eyebrow.split("·")[1]?.trim()}
                    </span>
                  </span>
                </span>
                <ArrowRightIcon
                  className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                    isSelected
                      ? "translate-x-0.5 text-[#343C32]"
                      : "text-[#A79E90]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Spotlight Panel */}
        <div
          id="ecosystem-detail-panel"
          role="tabpanel"
          aria-labelledby={`desktop-service-tab-${current.id}`}
          className="animate-fade-up overflow-hidden rounded-2xl border border-[#DED7C9] bg-[#FCFBF8] shadow-[0_14px_36px_rgba(32,30,27,0.05)]"
        >
          {/* Top Structured Care Flow Strip */}
          <div className="border-b border-[#E5DFD3] bg-[#EFECE4] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#343C32] uppercase">
                <ExperienceIcon
                  id={current.id}
                  className={`h-4 w-4 ${
                    current.id === "rescue"
                      ? "text-[#B83D30]"
                      : "text-[#343C32]"
                  }`}
                />
                <span>{current.eyebrow}</span>
              </span>
              <span className="rounded-full border border-[#D8D0C1] bg-[#FCFBF8] px-3 py-1 text-xs font-medium text-[#59544C]">
                {current.boundaryLabel}
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {current.workflowSteps.map((step, sIdx) => (
                <div
                  key={step.label}
                  className="rounded-xl border border-[#E5DFD3] bg-[#FCFBF8] p-3.5"
                >
                  <span className="font-editorial text-sm text-[#8C6735] tabular-nums">
                    0{sIdx + 1} · {step.label}
                  </span>
                  <p className="mt-1 text-xs leading-[1.45] text-[#59544C]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h3 className="font-editorial text-[28px] leading-[1.12] tracking-[-0.01em] text-[#201E1B] sm:text-[34px]">
              {current.title}
            </h3>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#59544C]">
              {current.summary}
            </p>

            <ul className="mt-5 space-y-2.5">
              {current.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-[1.55] text-[#201E1B]"
                >
                  <CheckCircleIcon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      current.id === "rescue"
                        ? "text-[#B83D30]"
                        : "text-[#343C32]"
                    }`}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD3] pt-5">
              <span className="max-w-sm text-xs leading-[1.5] font-medium text-[#59544C]">
                {current.availabilityNote}
              </span>
              <a
                href="#app-access"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#343C32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262D25] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
