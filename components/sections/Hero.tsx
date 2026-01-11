import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { getBorderRadiusClass, getButtonStyleClasses } from "@/lib/utils/brand-kit";
import { BrandKit, CTAButton, Media, TypeformEmbed } from "@/lib/types/page";

interface HeroParams {
  headline: string;
  subheadline?: string;
  cta_primary?: CTAButton;
  cta_secondary?: CTAButton;
  media?: Media;
  typeform_embed?: TypeformEmbed;
}

interface HeroProps {
  variant: string;
  params: HeroParams;
  brandKit: BrandKit;
  onCTAClick?: (cta: CTAButton) => void;
}

export function Hero({ variant, params, brandKit, onCTAClick }: HeroProps) {
  const borderRadius = getBorderRadiusClass(brandKit.style.border_radius);
  const primaryButtonClass = getButtonStyleClasses(brandKit.style.button_style, "primary");
  const secondaryButtonClass = getButtonStyleClasses(brandKit.style.button_style, "secondary");

  const handleCTAClick = (cta: CTAButton) => {
    if (cta.action === "scroll_to_section" && cta.target) {
      const element = document.querySelector(cta.target);
      element?.scrollIntoView({ behavior: "smooth" });
    } else if (cta.action === "external_url" && cta.target) {
      window.open(cta.target, "_blank");
    } else if (cta.action === "typeform_popup" && cta.target) {
      // Typeform popup will be handled separately
      onCTAClick?.(cta);
    }
  };

  // Centered variant
  if (variant === "hero-centered") {
    return (
      <section className="relative py-20 px-6 text-center bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-background)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-text-primary)] mb-6">
            {params.headline}
          </h1>
          {params.subheadline && (
            <p className="text-xl text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto">
              {params.subheadline}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {params.cta_primary && (
              <button
                onClick={() => handleCTAClick(params.cta_primary!)}
                className={cn(primaryButtonClass, borderRadius)}
              >
                {params.cta_primary.label}
              </button>
            )}
            {params.cta_secondary && (
              <button
                onClick={() => handleCTAClick(params.cta_secondary!)}
                className={cn(secondaryButtonClass, borderRadius)}
              >
                {params.cta_secondary.label}
              </button>
            )}
          </div>
          {params.media && params.media.type === "image" && (
            <div className="mt-12">
              <Image
                src={params.media.src}
                alt={params.media.alt || ""}
                width={1200}
                height={600}
                className={cn("w-full h-auto", borderRadius)}
              />
            </div>
          )}
        </div>
      </section>
    );
  }

  // Split image right
  if (variant === "hero-split-image-right") {
    return (
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-text-primary)] mb-6">
              {params.headline}
            </h1>
            {params.subheadline && (
              <p className="text-xl text-[var(--color-text-secondary)] mb-8">
                {params.subheadline}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              {params.cta_primary && (
                <button
                  onClick={() => handleCTAClick(params.cta_primary!)}
                  className={cn(primaryButtonClass, borderRadius)}
                >
                  {params.cta_primary.label}
                </button>
              )}
              {params.cta_secondary && (
                <button
                  onClick={() => handleCTAClick(params.cta_secondary!)}
                  className={cn(secondaryButtonClass, borderRadius)}
                >
                  {params.cta_secondary.label}
                </button>
              )}
            </div>
          </div>
          {params.media && params.media.type === "image" && (
            <div className="relative h-[500px]">
              <Image
                src={params.media.src}
                alt={params.media.alt || ""}
                fill
                className={cn("object-cover", borderRadius)}
              />
            </div>
          )}
        </div>
      </section>
    );
  }

  // Split image left
  if (variant === "hero-split-image-left") {
    return (
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {params.media && params.media.type === "image" && (
            <div className="relative h-[500px] order-2 md:order-1">
              <Image
                src={params.media.src}
                alt={params.media.alt || ""}
                fill
                className={cn("object-cover", borderRadius)}
              />
            </div>
          )}
          <div className="order-1 md:order-2">
            <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-text-primary)] mb-6">
              {params.headline}
            </h1>
            {params.subheadline && (
              <p className="text-xl text-[var(--color-text-secondary)] mb-8">
                {params.subheadline}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              {params.cta_primary && (
                <button
                  onClick={() => handleCTAClick(params.cta_primary!)}
                  className={cn(primaryButtonClass, borderRadius)}
                >
                  {params.cta_primary.label}
                </button>
              )}
              {params.cta_secondary && (
                <button
                  onClick={() => handleCTAClick(params.cta_secondary!)}
                  className={cn(secondaryButtonClass, borderRadius)}
                >
                  {params.cta_secondary.label}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Minimal variant
  if (variant === "hero-minimal") {
    return (
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold text-[var(--color-text-primary)] mb-8 leading-tight">
            {params.headline}
          </h1>
          {params.subheadline && (
            <p className="text-2xl text-[var(--color-text-secondary)] mb-10">
              {params.subheadline}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4">
            {params.cta_primary && (
              <button
                onClick={() => handleCTAClick(params.cta_primary!)}
                className={cn(primaryButtonClass, borderRadius)}
              >
                {params.cta_primary.label}
              </button>
            )}
            {params.cta_secondary && (
              <button
                onClick={() => handleCTAClick(params.cta_secondary!)}
                className={cn(secondaryButtonClass, borderRadius)}
                >
                {params.cta_secondary.label}
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Gradient variant
  if (variant === "hero-gradient") {
    return (
      <section className="relative py-32 px-6 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            {params.headline}
          </h1>
          {params.subheadline && (
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
              {params.subheadline}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {params.cta_primary && (
              <button
                onClick={() => handleCTAClick(params.cta_primary!)}
                className={cn(
                  "px-8 py-4 bg-white text-[var(--color-primary)] font-medium hover:bg-opacity-90 transition",
                  borderRadius
                )}
              >
                {params.cta_primary.label}
              </button>
            )}
            {params.cta_secondary && (
              <button
                onClick={() => handleCTAClick(params.cta_secondary!)}
                className={cn(
                  "px-8 py-4 border-2 border-white text-white font-medium hover:bg-white hover:text-[var(--color-primary)] transition",
                  borderRadius
                )}
              >
                {params.cta_secondary.label}
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Default fallback
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4">{params.headline}</h1>
        {params.subheadline && <p className="text-xl mb-6">{params.subheadline}</p>}
      </div>
    </section>
  );
}
