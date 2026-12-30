"use client";

import Image from "next/image";
import { useState } from "react";
import { MOHALLA_PILLARS, PARTNER_ROLE_GROUPS } from "../data/homepage";
import { ArrowRightIcon, ShieldCheckIcon } from "./icons";
import { SectionShell } from "./section-shell";

const ALL_ROLES = PARTNER_ROLE_GROUPS.flatMap((g) => g.roles);

export function MohallaPartnersSection() {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(
    ALL_ROLES[0]?.id ?? "vets",
  );

  const selectedRole =
    ALL_ROLES.find((r) => r.id === selectedRoleId) ?? ALL_ROLES[0];

  return (
    <>
      {/* Mohalla & 4Cs Editorial Section */}
      <SectionShell id="mohalla" tone="porcelain">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6735] uppercase">
              Mohalla of Humans &amp; Animals
            </p>
            <h2 className="font-editorial mt-2 text-[34px] leading-[1.08] tracking-[-0.015em] text-[#201E1B] sm:text-[44px]">
              Built for neighbourhoods that show up together.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#59544C]">
              AuMoha connects companion pet parents, street feeders, local
              responders, and clinics around four guiding commitments — starting
              in close-knit local circles and expanding responsibly.
            </p>

            <div className="mt-8 rounded-2xl border border-[#DED7C9] bg-[#EFECE4] p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <Image
                  src="/assets/aumoha-logo.png"
                  alt="AuMoha protective emblem"
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <div>
                  <p className="font-editorial text-xl text-[#201E1B]">
                    Rescue · Protect · Care
                  </p>
                  <p className="text-xs font-medium text-[#59544C]">
                    Companion pets indoors &amp; community animals outdoors
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-[#DCD4C4] pt-4 text-sm leading-[1.65] text-[#59544C]">
                Rather than separating rescue welfare from everyday pet
                services, AuMoha anchors both in one accountable neighbourhood
                network.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]">
            {MOHALLA_PILLARS.map((pillar) => (
              <div key={pillar.number} className="flex gap-5 py-6">
                <span className="font-editorial text-3xl text-[#8C6735] tabular-nums">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="text-[18px] font-semibold text-[#201E1B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.62] text-[#59544C]">
                    {pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      {/* Interactive Partner Ecosystem Section (9 Roles Overview) */}
      <SectionShell id="partners" tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6735] uppercase">
              Partner Network · 9 Roles
            </p>
            <h2 className="font-editorial mt-2 text-[34px] leading-[1.08] tracking-[-0.015em] text-[#201E1B] sm:text-[44px]">
              Join with role-specific verification.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#59544C]">
              Tap any role to review its scope and verification focus. Every
              submission enters manual review first — applying never
              auto-publishes an unverified listing.
            </p>

            {/* Selected Role Verification Inspector */}
            {selectedRole && (
              <div className="mt-7 rounded-2xl border border-[#DED7C9] bg-[#FCFBF8] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#343C32] uppercase">
                  <ShieldCheckIcon className="h-4 w-4 text-[#8C6735]" />
                  <span>{selectedRole.name} · Onboarding Criteria</span>
                </div>
                <p className="mt-2.5 text-sm leading-[1.6] font-medium text-[#201E1B]">
                  {selectedRole.verificationFocus}
                </p>
                <p className="mt-2 text-xs leading-[1.55] text-[#59544C]">
                  {selectedRole.activationNote}
                </p>
                <div className="mt-5 border-t border-[#E5DFD3] pt-4">
                  <a
                    href="#app-access"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#343C32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262D25] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
                  >
                    <span>See Onboarding &amp; App Access</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {PARTNER_ROLE_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#DED7C9] bg-[#FCFBF8] p-5 sm:p-6"
              >
                <h3 className="text-xs font-semibold tracking-[0.12em] text-[#8C6735] uppercase">
                  {group.group}
                </h3>
                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {group.roles.map((role) => {
                    const isSelected = role.id === selectedRoleId;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedRoleId(role.id)}
                        className={`rounded-xl border px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32] ${
                          isSelected
                            ? "border-[#343C32] bg-[#343C32] text-white"
                            : "border-[#E5DFD3] bg-[#F7F5F0] text-[#201E1B] hover:border-[#CEC5B6] hover:bg-[#EFECE4]"
                        }`}
                      >
                        <span className="block text-[15px] font-semibold">
                          {role.name}
                        </span>
                        <span
                          className={`mt-0.5 block text-xs ${
                            isSelected ? "text-[#E6E2D8]" : "text-[#59544C]"
                          }`}
                        >
                          {role.scope}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
