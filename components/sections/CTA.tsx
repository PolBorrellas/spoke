import { cn } from "@/lib/utils/cn";
import { getBorderRadiusClass, getButtonStyleClasses } from "@/lib/utils/brand-kit";
import { BrandKit, CTAButton } from "@/lib/types/page";

interface CTAParams {
  headline: string;
  subheadline?: string;
  cta_primary: CTAButton;
}

interface CTAProps {
  variant: string;
  params: CTAParams;
  brandKit: BrandKit;
  onCTAClick?: (cta: CTAButton) => void;
}

export function CTA({ variant, params, brandKit, onCTAClick }: CTAProps) {
  const borderRadius = getBorderRadiusClass(brandKit.style.border_radius);
  const primaryButtonClass = getButtonStyleClasses(brandKit.style.button_style, "primary");

  const handleCTAClick = () => {
    if (params.cta_primary.action === "scroll_to_section" && params.cta_primary.target) {
      const element = document.querySelector(params.cta_primary.target);
      element?.scrollIntoView({ behavior: "smooth" });
    } else if (params.cta_primary.action === "external_url" && params.cta_primary.target) {
      window.open(params.cta_primary.target, "_blank");
    } else {
      onCTAClick?.(params.cta_primary);
    }
  };

  // Centered variant
  if (variant === "cta-centered") {
    return (
      <section className="py-20 px-6 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {params.headline}
          </h2>
          {params.subheadline && (
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {params.subheadline}
            </p>
          )}
          <button
            onClick={handleCTAClick}
            className={cn(
              "px-8 py-4 bg-white text-[var(--color-primary)] font-medium hover:bg-opacity-90 transition text-lg",
              borderRadius
            )}
          >
            {params.cta_primary.label}
          </button>
        </div>
      </section>
    );
  }

  // Banner variant
  if (variant === "cta-banner") {
    return (
      <section className="py-12 px-6 bg-[var(--color-primary)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-white mb-2">{params.headline}</h3>
            {params.subheadline && (
              <p className="text-lg text-white/90">{params.subheadline}</p>
            )}
          </div>
          <button
            onClick={handleCTAClick}
            className={cn(
              "px-8 py-3 bg-white text-[var(--color-primary)] font-medium hover:bg-opacity-90 transition whitespace-nowrap",
              borderRadius
            )}
          >
            {params.cta_primary.label}
          </button>
        </div>
      </section>
    );
  }

  // Default fallback
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">{params.headline}</h2>
        {params.subheadline && <p className="text-xl mb-6">{params.subheadline}</p>}
        <button onClick={handleCTAClick} className={cn(primaryButtonClass, borderRadius)}>
          {params.cta_primary.label}
        </button>
      </div>
    </section>
  );
}
