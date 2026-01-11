import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { getBorderRadiusClass, getShadowClass } from "@/lib/utils/brand-kit";
import { BrandKit } from "@/lib/types/page";

interface Feature {
  title: string;
  description: string;
  icon?: string;
  image?: string;
}

interface FeaturesParams {
  heading?: string;
  subheading?: string;
  features: Feature[];
}

interface FeaturesProps {
  variant: string;
  params: FeaturesParams;
  brandKit: BrandKit;
}

export function Features({ variant, params, brandKit }: FeaturesProps) {
  const borderRadius = getBorderRadiusClass(brandKit.style.border_radius);
  const shadow = getShadowClass(brandKit.style.shadow);

  // Grid variant
  if (variant === "features-grid") {
    return (
      <section className="py-20 px-6 bg-[var(--color-background)]">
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {params.features.map((feature, index) => (
              <div
                key={index}
                className={cn(
                  "p-6 bg-[var(--color-surface)] border border-gray-200",
                  borderRadius,
                  shadow
                )}
              >
                {feature.icon && (
                  <div className="w-12 h-12 bg-[var(--color-primary)] bg-opacity-10 flex items-center justify-center mb-4 rounded-lg">
                    <Check className="w-6 h-6 text-[var(--color-primary)]" />
                  </div>
                )}
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[var(--color-text-secondary)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Alternating variant
  if (variant === "features-alternating") {
    return (
      <section className="py-20 px-6">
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
          <div className="space-y-20">
            {params.features.map((feature, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className="grid md:grid-cols-2 gap-12 items-center"
                >
                  {feature.image && (
                    <div className={cn("relative h-[400px]", isEven ? "order-1" : "order-2")}>
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className={cn("object-cover", borderRadius)}
                      />
                    </div>
                  )}
                  <div className={isEven ? "order-2" : "order-1"}>
                    <h3 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-[var(--color-text-secondary)]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // List variant
  if (variant === "features-list") {
    return (
      <section className="py-20 px-6 bg-[var(--color-surface)]">
        <div className="max-w-4xl mx-auto">
          {(params.heading || params.subheading) && (
            <div className="text-center mb-12">
              {params.heading && (
                <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4">
                  {params.heading}
                </h2>
              )}
              {params.subheading && (
                <p className="text-xl text-[var(--color-text-secondary)]">
                  {params.subheading}
                </p>
              )}
            </div>
          )}
          <div className="space-y-6">
            {params.features.map((feature, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-[var(--color-primary)] rounded-full flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">{feature.description}</p>
                </div>
              </div>
            ))}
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
          {params.features.map((feature, index) => (
            <div key={index}>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
