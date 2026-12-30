import type { ReactNode } from "react";
import { Container } from "@aumoha/ui/container";

type SectionTone = "porcelain" | "alabaster" | "sand" | "olive";

type SectionShellProps = {
  id?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
};

const TONE_CLASSES: Record<SectionTone, string> = {
  porcelain: "bg-[#F7F5F0] text-[#201E1B]",
  alabaster: "bg-[#FCFBF8] text-[#201E1B] border-y border-[#E5DFD3]",
  sand: "bg-[#EFECE4] text-[#201E1B] border-y border-[#E2DACB]",
  olive: "bg-[#343C32] text-white",
};

/**
 * Shared editorial section shell preserving consistent horizontal gutters,
 * vertical rhythm, and cohesive AuMoha surface tones across pages.
 */
export function SectionShell({
  id,
  tone = "porcelain",
  className = "",
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`py-14 md:py-20 lg:py-24 ${TONE_CLASSES[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
