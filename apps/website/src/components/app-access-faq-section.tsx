"use client";

import type { KeyboardEvent } from "react";
import { useRef, useState } from "react";
import { APP_INSTALL_GUIDES, HOMEPAGE_FAQS } from "../data/homepage";
import { ArrowRightIcon, ExternalArrowIcon } from "./icons";
import { SectionShell } from "./section-shell";

type DeviceKey = keyof typeof APP_INSTALL_GUIDES;

const DEVICE_TABS: readonly { key: DeviceKey; label: string }[] = [
  { key: "android", label: "Android" },
  { key: "ios", label: "iPhone" },
  { key: "desktop", label: "Desktop" },
];

export function AppAccessFaqSection() {
  const [device, setDevice] = useState<DeviceKey>("android");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % DEVICE_TABS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + DEVICE_TABS.length) % DEVICE_TABS.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = DEVICE_TABS.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const nextTab = DEVICE_TABS[nextIdx];
      if (nextTab) {
        setDevice(nextTab.key);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  }

  return (
    <SectionShell id="about" tone="porcelain">
      {/* Deep Olive App Access Panel */}
      <div
        id="app-access"
        className="rounded-3xl bg-[#343C32] p-7 text-white shadow-[0_18px_46px_rgba(32,30,27,0.12)] sm:p-10 lg:p-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#F0D6A5] uppercase">
              Browser Web Application
            </p>
            <h2 className="font-editorial mt-2.5 text-[32px] leading-[1.1] text-white sm:text-[42px]">
              Access AuMoha directly in your browser.
            </h2>
            <p className="mt-4 max-w-lg text-[15.5px] leading-[1.65] text-[#E4E0D6]">
              No App Store wait is required. Open the web application on mobile
              or desktop, and add it to your home screen for quick access to
              consultations, SOS reporting, and community care updates.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#services"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F0D6A5] px-6 py-3 text-sm font-semibold text-[#201E1B] transition-colors hover:bg-[#E7C98F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0D6A5]"
              >
                <span>Explore Ecosystem Services</span>
                <ExternalArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="#partners"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0D6A5]"
              >
                <span>Review Partner Roles</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/15 p-5 sm:p-6">
            <div
              role="tablist"
              aria-label="Browser installation guide by device"
              className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#262D25] p-1.5"
            >
              {DEVICE_TABS.map(({ key, label }, idx) => {
                const isSelected = device === key;
                return (
                  <button
                    key={key}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`device-tab-${key}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="device-guide-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setDevice(key)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`min-h-10 rounded-lg px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D6A5] sm:text-sm ${
                      isSelected
                        ? "bg-[#F0D6A5] text-[#201E1B]"
                        : "text-[#DFDBD2] hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <ol
              id="device-guide-panel"
              role="tabpanel"
              aria-labelledby={`device-tab-${device}`}
              className="mt-5 space-y-2.5 text-sm leading-[1.55] text-[#F2EEE6]"
            >
              {APP_INSTALL_GUIDES[device].map((stepText, idx) => (
                <li key={stepText} className="flex gap-3">
                  <span className="font-editorial text-base text-[#F0D6A5] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{stepText}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div
        id="faq"
        className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[0.78fr_1.22fr]"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6735] uppercase">
            Questions &amp; Clarity
          </p>
          <h2 className="font-editorial mt-2 text-[32px] leading-[1.1] text-[#201E1B] sm:text-[40px]">
            Honest answers before you begin.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#59544C]">
            Clear boundaries and expectations for pet parents, community
            helpers, and partner applicants.
          </p>
        </div>

        <div className="divide-y divide-[#DED7C9] border-y border-[#DED7C9]">
          {HOMEPAGE_FAQS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#201E1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32] [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="font-editorial text-2xl leading-none text-[#8C6735] transition-transform duration-150 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-6 text-[15px] leading-[1.65] text-[#59544C]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
