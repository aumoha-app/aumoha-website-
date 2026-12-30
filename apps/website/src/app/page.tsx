import { AppAccessFaqSection } from "../components/app-access-faq-section";
import { EcosystemExplorerSection } from "../components/ecosystem-explorer-section";
import { HeroSection } from "../components/hero-section";
import { JourneyTimelineSection } from "../components/journey-timeline-section";
import { MohallaPartnersSection } from "../components/mohalla-partners-section";
import { RescueRecoverySection } from "../components/rescue-recovery-section";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { TrustCityBar } from "../components/trust-city-bar";
import { HOMEPAGE_FAQS } from "../data/homepage";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://aumoha.com"
).replace(/\/+$/, "");

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AuMoha",
    alternateName: "Mohalla of Humans & Animals",
    url: siteUrl,
    logo: `${siteUrl}/assets/aumoha-logo.png`,
    description:
      "Animal care ecosystem connecting rescue coordination, verified veterinary guidance, everyday pet services, and community welfare.",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AuMoha",
    url: siteUrl,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  },
];

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#201E1B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <HeroSection />
        <TrustCityBar />
        <RescueRecoverySection />
        <EcosystemExplorerSection />
        <JourneyTimelineSection />
        <MohallaPartnersSection />
        <AppAccessFaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
