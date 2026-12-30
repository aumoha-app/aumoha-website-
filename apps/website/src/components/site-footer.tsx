import { Container } from "@aumoha/ui/container";
import { BrandLogo } from "./brand-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E2DACB] bg-[#EFECE4] py-12 text-[#59544C]">
      <Container>
        <div className="grid gap-10 border-b border-[#DCD4C4] pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandLogo variant="footer" href="#hero" />
            <p className="mt-4 max-w-md text-sm leading-[1.65]">
              An Indian animal well-being ecosystem connecting pet parents,
              street feeders, rescuers, veterinarians, and verified local care
              partners around one continuous journey.
            </p>
            <p className="mt-3 text-xs font-medium text-[#343C32]">
              Initial pilot focus: Rourkela · Partner review open nationwide
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#201E1B] uppercase">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#services"
                  className="inline-block py-0.5 transition-colors hover:text-[#201E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32]"
                >
                  Services &amp; Care
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="inline-block py-0.5 transition-colors hover:text-[#201E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32]"
                >
                  Rescue to Recovery
                </a>
              </li>
              <li>
                <a
                  href="#mohalla"
                  className="inline-block py-0.5 transition-colors hover:text-[#201E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32]"
                >
                  Mohalla Community
                </a>
              </li>
              <li>
                <a
                  href="#partners"
                  className="inline-block py-0.5 transition-colors hover:text-[#201E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32]"
                >
                  Partner Network (9 Roles)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#201E1B] uppercase">
              Access &amp; Trust
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#app-access"
                  className="inline-block py-0.5 transition-colors hover:text-[#201E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32]"
                >
                  Browser App Access
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-block py-0.5 transition-colors hover:text-[#201E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#343C32]"
                >
                  Questions &amp; Boundaries
                </a>
              </li>
              <li className="pt-1 text-xs leading-[1.5] text-[#59544C]">
                Manual partner verification required · Dedicated service,
                support, and legal pages follow in Page 2+.
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-[#59544C]">
          <span>AuMoha · Mohalla of Humans &amp; Animals</span>
          <span>Rescue · Protect · Care</span>
          <a
            href="#hero"
            className="font-semibold text-[#201E1B] underline decoration-[#8C6735] underline-offset-4 transition-colors hover:text-[#343C32]"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
