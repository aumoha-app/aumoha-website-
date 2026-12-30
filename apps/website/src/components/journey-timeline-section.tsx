"use client";

import { useState } from "react";
import { EXTENDED_CONTINUUM, JOURNEY_STAGES } from "../data/homepage";
import { ChevronDownIcon, UsersIcon } from "./icons";
import { SectionShell } from "./section-shell";

export function JourneyTimelineSection() {
  const [selectedStage, setSelectedStage] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const activeStage = JOURNEY_STAGES[selectedStage] ?? JOURNEY_STAGES[0];

  return (
    <SectionShell id="how-it-works" tone="sand">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6735] uppercase">
            How It Works
          </p>
          <h2 className="font-editorial mt-2 text-[34px] leading-[1.08] tracking-[-0.015em] text-[#201E1B] sm:text-[44px]">
            Care doesn&apos;t stop at rescue.
          </h2>
        </div>
        <p className="max-w-md text-[15.5px] leading-[1.65] text-[#59544C]">
          Select any stage to inspect who steps in and how information carries
          cleanly from emergency help into ongoing daily care.
        </p>
      </div>

      {/* Interactive 4-Stage Timeline */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {JOURNEY_STAGES.map((stage, idx) => {
          const isActive = idx === selectedStage;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setSelectedStage(idx)}
              aria-pressed={isActive}
              className={`group relative flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32] ${
                isActive
                  ? "border-[#343C32] bg-[#FCFBF8] shadow-[0_10px_28px_rgba(32,30,27,0.06)]"
                  : "border-[#DED7C9] bg-[#F7F5F0]/80 hover:border-[#CEC5B6] hover:bg-[#FCFBF8]"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-editorial text-2xl text-[#8C6735] tabular-nums">
                  {stage.step}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    idx === 0
                      ? "bg-[#B83D30]"
                      : isActive
                        ? "bg-[#343C32]"
                        : "bg-[#CEC5B6]"
                  }`}
                />
              </div>
              <h3 className="mt-3 text-lg font-semibold text-[#201E1B]">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[#59544C]">
                {stage.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Handoff Insight Bar */}
      {activeStage && (
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#DED7C9] bg-[#FCFBF8] p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3">
            <UsersIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#343C32]" />
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#8C6735] uppercase">
                Stage {activeStage.step} · {activeStage.participants}
              </p>
              <p className="mt-1 text-sm leading-[1.55] text-[#201E1B]">
                {activeStage.handoffDetail}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#CEC5B6] bg-[#F7F5F0] px-5 py-2 text-sm font-semibold text-[#201E1B] transition-colors hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
          >
            <span>
              {expanded ? "Hide 9-stage continuum" : "View full 9-stage path"}
            </span>
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform duration-150 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}

      {expanded && (
        <div className="animate-fade-up mt-4 rounded-2xl border border-[#DED7C9] bg-[#FCFBF8] p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#59544C] uppercase">
            Full Intended Ecosystem Continuum (Activated per verified regional
            participation)
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {EXTENDED_CONTINUUM.map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <span className="rounded-lg border border-[#E5DFD3] bg-[#F7F5F0] px-3 py-1.5 text-sm font-medium text-[#201E1B]">
                  {label}
                </span>
                {i < EXTENDED_CONTINUUM.length - 1 && (
                  <span aria-hidden="true" className="text-[#8C6735]">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </SectionShell>
  );
}
