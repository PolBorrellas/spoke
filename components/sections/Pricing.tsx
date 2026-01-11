import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { getBorderRadiusClass, getButtonStyleClasses, getShadowClass } from "@/lib/utils/brand-kit";
import { BrandKit, CTAButton } from "@/lib/types/page";

interface PricingPlan {
  name: string;
  price: string;
  price_subtext?: string;
  description?: string;
  features: string[];
  cta_label: string;
  cta_action: "external_url" | "typeform_popup";
  cta_target: string;
  is_highlighted?: boolean;
  highlight_label?: string;
}

interface PricingParams {
  heading?: string;
  subheading?: string;
  plans: PricingPlan[];
}

interface PricingProps {
  variant: string;
  params: PricingParams;
  brandKit: BrandKit;
  onCTAClick?: (cta: CTAButton) => void;
}

export function Pricing({ variant, params, brandKit, onCTAClick }: PricingProps) {
  const borderRadius = getBorderRadiusClass(brandKit.style.border_radius);
  const shadow = getShadowClass(brandKit.style.shadow);
  const primaryButtonClass = getButtonStyleClasses(brandKit.style.button_style, "primary");

  const handleCTAClick = (plan: PricingPlan) => {
    const cta: CTAButton = {
      label: plan.cta_label,
      action: plan.cta_action,
      target: plan.cta_target,
    };
    onCTAClick?.(cta);
  };

  // Tiers variant
  if (variant === "pricing-tiers") {
    return (
      <section className="py-20 px-6 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto">
          {(params.heading || params.subheading) && (
            <div className="text-center mb-16">
              {params.heading && (
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4">
                  {params.heading}
                </h2>
              )}
              {params.subheading && (
                <p className="text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                  {params.subheading}
                </p>
              )}
            </div>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {params.plans.map((plan, index) => (
              <div
                key={index}
                className={cn(
                  "relative p-8 bg-white border-2",
                  plan.is_highlighted
                    ? "border-[var(--color-primary)] scale-105"
                    : "border-gray-200",
                  borderRadius,
                  shadow
                )}
              >
                {plan.is_highlighted && plan.highlight_label && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[var(--color-primary)] text-white text-sm font-medium rounded-full">
                    {plan.highlight_label}
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
                    {plan.name}
                  </h3>
                  {plan.description && (
                    <p className="text-sm text-[var(--color-text-secondary)] mb-4">
                      {plan.description}
                    </p>
                  )}
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-[var(--color-text-primary)]">
                      {plan.price}
                    </span>
                  </div>
                  {plan.price_subtext && (
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {plan.price_subtext}
                    </p>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--color-text-secondary)]">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleCTAClick(plan)}
                  className={cn(
                    primaryButtonClass,
                    borderRadius,
                    "w-full justify-center"
                  )}
                >
                  {plan.cta_label}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Single plan variant
  if (variant === "pricing-single") {
    const plan = params.plans[0];
    if (!plan) return null;

    return (
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          {params.heading && (
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4">
              {params.heading}
            </h2>
          )}
          {params.subheading && (
            <p className="text-xl text-[var(--color-text-secondary)] mb-12">
              {params.subheading}
            </p>
          )}
          <div className={cn("p-10 bg-[var(--color-surface)] border-2 border-gray-200", borderRadius, shadow)}>
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
                {plan.name}
              </h3>
              {plan.description && (
                <p className="text-[var(--color-text-secondary)] mb-6">{plan.description}</p>
              )}
              <div className="mb-2">
                <span className="text-5xl font-bold text-[var(--color-text-primary)]">
                  {plan.price}
                </span>
              </div>
              {plan.price_subtext && (
                <p className="text-[var(--color-text-secondary)]">{plan.price_subtext}</p>
              )}
            </div>
            <ul className="space-y-4 mb-8 text-left max-w-md mx-auto">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-[var(--color-text-secondary)]">{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleCTAClick(plan)}
              className={cn(primaryButtonClass, borderRadius, "text-lg px-8 py-4")}
            >
              {plan.cta_label}
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Default fallback
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">{params.heading}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {params.plans.map((plan, index) => (
            <div key={index} className="p-6 border rounded-lg">
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-3xl font-bold mb-4">{plan.price}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCTAClick(plan)}
                className="w-full py-2 bg-blue-600 text-white rounded"
              >
                {plan.cta_label}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
