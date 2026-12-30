import Image from "next/image";
import { Container } from "@aumoha/ui/container";
import { ArrowRightIcon } from "./icons";

export function RescueRecoverySection() {
  return (
    <section
      id="rescue-to-recovery"
      className="border-b border-[#E2DACB] bg-[#EFECE4] py-14 md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          {/* Left Architectural Editorial Photo Frame */}
          <div className="mx-auto w-full max-w-[540px] lg:mx-0">
            <figure className="overflow-hidden rounded-2xl border border-[#DDD5C7] bg-[#FCFBF8] shadow-[0_12px_32px_rgba(32,30,27,0.06)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/assets/hero-care-mobile-v2.jpg"
                  alt="An Indian community dog and tabby cat resting calmly side-by-side beside their caregiver on sunlit steps"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-[50%_76%] transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-[#E5DFD3] px-5 py-3 text-xs font-medium text-[#59544C]">
                <span>Rescue to Recovery · Continuity of care</span>
                <span className="text-[#343C32]">
                  Street &amp; Companion Care
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right Copy with Signature Vertical Hairline */}
          <div className="flex flex-col justify-center lg:border-l lg:border-[#CEC5B6] lg:pl-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C6735] uppercase">
              Why Continuity Matters
            </p>
            <h2 className="font-editorial mt-3 text-[34px] leading-[1.08] tracking-[-0.015em] text-[#201E1B] sm:text-[42px] lg:text-[46px]">
              From urgent help to calm, lifelong healing.
            </h2>
            <p className="mt-4 max-w-[460px] text-[16.5px] leading-[1.68] text-[#59544C]">
              Rescue shouldn&apos;t end at emergency triage. AuMoha keeps field
              context, veterinary evaluation, recovery nutrition, and everyday
              care connected — so every animal has a clear path forward.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a
                href="#how-it-works"
                className="group inline-flex min-h-11 items-center gap-2 border-b-[1.5px] border-[#343C32] pb-0.5 text-[15.5px] font-semibold text-[#201E1B] transition-colors hover:border-[#8C6735] hover:text-[#343C32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
              >
                <span>See how the care journey works</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
