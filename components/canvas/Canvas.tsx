"use client";

import { Page, Section, CTAButton } from "@/lib/types/page";
import { generateBrandKitCSSVariables } from "@/lib/utils/brand-kit";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Pricing } from "@/components/sections/Pricing";
import { CTA } from "@/components/sections/CTA";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";

interface CanvasProps {
  page: Page;
  selectedSectionId?: string;
  onSectionClick?: (sectionId: string) => void;
  onCTAClick?: (cta: CTAButton) => void;
}

export function Canvas({ page, selectedSectionId, onSectionClick, onCTAClick }: CanvasProps) {
  // Generate CSS variables from brand kit
  const cssVariables = generateBrandKitCSSVariables(page.brand_kit);

  const renderSection = (section: Section) => {
    const isSelected = selectedSectionId === section.id;
    // Only show selection UI if onSectionClick is provided (editor mode)
    const baseClass = onSectionClick
      ? isSelected
        ? "relative ring-4 ring-blue-500 ring-offset-4"
        : "relative hover:ring-2 hover:ring-blue-300 hover:ring-offset-2 cursor-pointer transition-all"
      : "relative";

    const sectionProps = {
      variant: section.variant_id,
      params: section.params,
      brandKit: page.brand_kit,
      onCTAClick,
    };

    let component;
    switch (section.component_type) {
      case "hero":
        component = <Hero {...sectionProps} />;
        break;
      case "features":
        component = <Features {...sectionProps} />;
        break;
      case "pricing":
        component = <Pricing {...sectionProps} />;
        break;
      case "cta":
        component = <CTA {...sectionProps} />;
        break;
      case "nav":
        component = <Nav {...sectionProps} />;
        break;
      case "footer":
        component = <Footer {...sectionProps} />;
        break;
      default:
        component = (
          <div className="p-8 bg-gray-100 text-center">
            <p className="text-gray-500">
              Unknown section type: {section.component_type}
            </p>
          </div>
        );
    }

    return (
      <div
        key={section.id}
        id={section.anchor_id}
        className={baseClass}
        onClick={() => onSectionClick?.(section.id)}
      >
        {component}
      </div>
    );
  };

  return (
    <div
      className="min-h-screen bg-[var(--color-background)]"
      style={cssVariables as React.CSSProperties}
    >
      {page.sections
        .filter((section) => section.visibility === "visible")
        .map(renderSection)}
    </div>
  );
}
