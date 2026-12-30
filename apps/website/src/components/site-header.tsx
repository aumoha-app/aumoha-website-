"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@aumoha/ui/container";
import { NAV_SERVICES } from "../data/homepage";
import { BrandLogo } from "./brand-logo";
import {
  ChevronDownIcon,
  CloseIcon,
  ExternalArrowIcon,
  MenuIcon,
  SirenIcon,
} from "./icons";

function selectServiceAndScroll(index: number) {
  window.dispatchEvent(
    new CustomEvent("aumoha:select-service", { detail: index }),
  );
  const el = document.getElementById("services");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        if (servicesOpen) {
          setServicesOpen(false);
          triggerRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [servicesOpen, mobileOpen]);

  function handleMenuItemKeyDown(
    event: KeyboardEvent<HTMLAnchorElement>,
    idx: number,
  ) {
    const count = NAV_SERVICES.length;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      menuItemRefs.current[(idx + 1) % count]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      menuItemRefs.current[(idx - 1 + count) % count]?.focus();
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#E5DFD3] bg-[#F7F5F0]/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_rgba(32,30,27,0.06)]" : ""
      }`}
    >
      <Container>
        <div className="flex h-[56px] items-center justify-between gap-3 lg:h-[74px]">
          <BrandLogo variant="header" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-[15px] font-medium text-[#201E1B] lg:flex"
          >
            <div className="relative" ref={dropdownRef}>
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 py-2 transition-colors hover:text-[#343C32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-150 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  id="desktop-services-menu"
                  role="menu"
                  className="animate-fade-up absolute top-full left-0 mt-2 w-84 rounded-2xl border border-[#DED7C9] bg-[#FCFBF8] p-2 shadow-[0_18px_40px_rgba(32,30,27,0.12)]"
                >
                  {NAV_SERVICES.map((item, idx) => (
                    <a
                      key={item.id}
                      ref={(el) => {
                        menuItemRefs.current[idx] = el;
                      }}
                      role="menuitem"
                      href={item.href}
                      onKeyDown={(e) => handleMenuItemKeyDown(e, idx)}
                      onClick={(e) => {
                        e.preventDefault();
                        setServicesOpen(false);
                        selectServiceAndScroll(idx);
                      }}
                      className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-[#343C32]"
                    >
                      <span className="block text-sm font-semibold text-[#201E1B]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#59544C]">
                        {item.summary}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#how-it-works"
              className="inline-flex min-h-11 items-center px-1 transition-colors hover:text-[#343C32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
            >
              How it Works
            </a>
            <a
              href="#mohalla"
              className="inline-flex min-h-11 items-center px-1 transition-colors hover:text-[#343C32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
            >
              Mohalla
            </a>
            <a
              href="#partners"
              className="inline-flex min-h-11 items-center px-1 transition-colors hover:text-[#343C32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
            >
              Partners
            </a>
            <a
              href="#about"
              className="inline-flex min-h-11 items-center px-1 transition-colors hover:text-[#343C32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32]"
            >
              About
            </a>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                selectServiceAndScroll(0);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#B83D30] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#B83D30] transition-colors duration-150 hover:bg-[#B83D30] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32] sm:min-h-10 sm:px-4 sm:text-sm"
            >
              <SirenIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>SOS</span>
            </a>

            <a
              href="#app-access"
              className="hidden min-h-10 items-center gap-2 rounded-full bg-[#343C32] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#262D25] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32] sm:inline-flex"
            >
              <span>Open AuMoha</span>
              <ExternalArrowIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#201E1B] transition-colors hover:bg-[#EBE7DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32] lg:hidden"
            >
              {mobileOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="animate-fade-up border-t border-[#E5DFD3] bg-[#F7F5F0] px-5 py-5 shadow-lg lg:hidden"
        >
          <div className="mx-auto max-w-[1200px] space-y-1">
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-semibold text-[#201E1B] hover:bg-[#FCFBF8]"
            >
              <span>Services</span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform duration-150 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="space-y-1 border-l-2 border-[#343C32]/30 pl-3">
                {NAV_SERVICES.map((item, idx) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      selectServiceAndScroll(idx);
                    }}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-[#59544C] hover:bg-[#FCFBF8] hover:text-[#201E1B]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}

            <a
              href="#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-3 py-2.5 text-base font-semibold text-[#201E1B] hover:bg-[#FCFBF8]"
            >
              How it Works
            </a>
            <a
              href="#mohalla"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-3 py-2.5 text-base font-semibold text-[#201E1B] hover:bg-[#FCFBF8]"
            >
              Mohalla
            </a>
            <a
              href="#partners"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-3 py-2.5 text-base font-semibold text-[#201E1B] hover:bg-[#FCFBF8]"
            >
              Partners
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-3 py-2.5 text-base font-semibold text-[#201E1B] hover:bg-[#FCFBF8]"
            >
              About
            </a>

            <div className="pt-3">
              <a
                href="#app-access"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#343C32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#262D25]"
              >
                <span>Open AuMoha</span>
                <ExternalArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
