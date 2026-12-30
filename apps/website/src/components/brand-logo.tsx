import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  variant?: "header" | "footer";
  href?: string;
};

export function BrandLogo({ variant = "header", href = "/" }: BrandLogoProps) {
  const isHeader = variant === "header";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#343C32] sm:gap-2"
      aria-label="AuMoha — Mohalla of Humans and Animals home"
    >
      <Image
        src="/assets/aumoha-logo.png"
        alt="AuMoha logo"
        width={64}
        height={64}
        priority={isHeader}
        className={`shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] ${
          isHeader
            ? "-mr-0.5 h-9 w-9 sm:mr-0 sm:h-12 sm:w-12"
            : "h-13 w-13 sm:h-14 sm:w-14"
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-[-0.015em] text-[#201E1B] ${
            isHeader
              ? "text-[18px] sm:text-[21px]"
              : "text-[22px] sm:text-[24px]"
          }`}
        >
          AuMoha
        </span>
        {!isHeader && (
          <span className="mt-1 text-[11px] font-medium tracking-[0.01em] text-[#5C5851]">
            Mohalla of Humans &amp; Animals
          </span>
        )}
      </span>
    </Link>
  );
}
