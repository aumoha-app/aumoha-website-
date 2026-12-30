"use client";

import Image from "next/image";
import { Container } from "@aumoha/ui/container";
import { ArrowRightIcon, SirenIcon } from "./icons";

export function HeroSection() {
  return (
    <section id="hero" className="relative bg-[var(--surface-page)]">
      <Container>
        <div className="py-10 sm:py-14 lg:w-[46%] lg:py-[6vw]">
          <p className="font-editorial text-xl sm:text-2xl">
            Rescue · Protect · Care
          </p>
          <div className="my-6 h-px w-14 bg-current" />
          <h1 className="font-editorial text-[clamp(2.5rem,8vw,4rem)] leading-[1.04] tracking-[-0.035em] lg:text-[clamp(3rem,4.25vw,4.5rem)]">
            Care for animals,
            <br />
            <em>every day.</em>
          </h1>
          <p className="mt-5 max-w-[38ch] leading-relaxed text-text-secondary">
            Explore AuMoha’s plans for veterinary visits, neighbourhood rescue
            and everyday pet care.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#services"
              className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-[var(--surface-olive)] px-5 font-semibold text-white hover:bg-[var(--surface-olive-hover)]"
            >
              Explore services <ArrowRightIcon className="size-4" />
            </a>
            <a
              href="#services"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("aumoha:select-service", { detail: 0 }),
                )
              }
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border px-4 font-semibold text-[var(--sos-accent-dark)] hover:bg-white"
            >
              <SirenIcon className="size-5" />
              Rescue info
            </a>
          </div>
          <p className="mt-4 text-sm text-text-secondary">
            This site cannot send a rescue request.
          </p>
        </div>
      </Container>
      <div className="relative aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[52%]">
        <Image
          src="/assets/hero-care.jpg"
          alt=""
          fill
          preload
          sizes="(min-width:1024px) 52vw, 100vw"
          className="object-cover object-[50%_38%]"
        />
      </div>
    </section>
  );
}
