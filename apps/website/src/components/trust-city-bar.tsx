"use client";

import { useState } from "react";
import { Container } from "@aumoha/ui/container";
import { CITY_AVAILABILITY_OPTIONS, TRUST_PRINCIPLES } from "../data/homepage";
import { CheckCircleIcon, MapPinIcon, ShieldCheckIcon } from "./icons";

export function TrustCityBar() {
  const [selectedCityId, setSelectedCityId] = useState<string>(
    CITY_AVAILABILITY_OPTIONS[0]?.id ?? "rourkela",
  );

  const selectedCity =
    CITY_AVAILABILITY_OPTIONS.find((c) => c.id === selectedCityId) ??
    CITY_AVAILABILITY_OPTIONS[0];

  return (
    <section
      aria-label="Verification standards and regional rollout status"
      className="border-y border-[#E5DFD3] bg-[#FCFBF8] py-8 md:py-10"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
          {/* Three Editorial Trust Principles */}
          <div className="grid gap-6 sm:grid-cols-3 sm:gap-5">
            {TRUST_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-1.5 border-l border-[#E2DACB] pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
              >
                <div className="flex items-center gap-2 text-[#343C32]">
                  <ShieldCheckIcon className="h-4 w-4 shrink-0 text-[#8C6735]" />
                  <h2 className="text-[14px] font-semibold tracking-[-0.01em] text-[#201E1B]">
                    {item.title}
                  </h2>
                </div>
                <p className="text-[13.5px] leading-[1.5] text-[#59544C]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Regional Availability Checker */}
          <div className="rounded-2xl border border-[#DED7C9] bg-[#F7F5F0] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#59544C] uppercase">
                <MapPinIcon className="h-3.5 w-3.5 text-[#343C32]" />
                <span>Service Availability Scope</span>
              </div>
              <div
                role="tablist"
                aria-label="Select region to check launch scope"
                className="inline-flex rounded-full border border-[#DED7C9] bg-[#FCFBF8] p-0.5"
              >
                {CITY_AVAILABILITY_OPTIONS.map((city) => {
                  const active = city.id === selectedCityId;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCityId(city.id)}
                      className={`min-h-8 rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32] ${
                        active
                          ? "bg-[#343C32] text-white"
                          : "text-[#59544C] hover:text-[#201E1B]"
                      }`}
                    >
                      {city.id === "rourkela"
                        ? "Rourkela Pilot"
                        : "Other Cities"}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedCity && (
              <div className="mt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-xs font-semibold text-[#343C32]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        selectedCity.id === "rourkela"
                          ? "bg-[#343C32]"
                          : "bg-[#8C6735]"
                      }`}
                    />
                    {selectedCity.status}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.5] text-[#59544C]">
                  {selectedCity.summary}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedCity.availableLayers.map((layer) => (
                    <span
                      key={layer}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#201E1B]"
                    >
                      <CheckCircleIcon className="h-3.5 w-3.5 text-[#343C32]" />
                      {layer}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
