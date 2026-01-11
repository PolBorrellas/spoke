import { BrandKit } from "@/lib/types/page";

// Generate CSS variables from Brand Kit
export function generateBrandKitCSSVariables(brandKit: BrandKit): Record<string, string> {
  return {
    "--color-primary": brandKit.colors.primary,
    "--color-secondary": brandKit.colors.secondary,
    "--color-accent": brandKit.colors.accent,
    "--color-background": brandKit.colors.background,
    "--color-surface": brandKit.colors.surface,
    "--color-text-primary": brandKit.colors.text_primary,
    "--color-text-secondary": brandKit.colors.text_secondary,
    "--color-text-on-primary": brandKit.colors.text_on_primary,
    "--font-heading": brandKit.typography.font_heading,
    "--font-body": brandKit.typography.font_body,
    "--font-size-base": `${brandKit.typography.base_size}px`,
  };
}

// Get border radius class from brand kit
export function getBorderRadiusClass(radius: BrandKit["style"]["border_radius"]): string {
  const map = {
    none: "rounded-none",
    small: "rounded-sm",
    medium: "rounded-md",
    large: "rounded-lg",
    full: "rounded-full",
  };
  return map[radius];
}

// Get button style classes from brand kit
export function getButtonStyleClasses(
  style: BrandKit["style"]["button_style"],
  variant: "primary" | "secondary" = "primary"
): string {
  const baseClasses = "px-6 py-3 font-medium transition-all duration-200";

  if (style === "solid") {
    return variant === "primary"
      ? `${baseClasses} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] hover:opacity-90`
      : `${baseClasses} bg-[var(--color-secondary)] text-white hover:opacity-90`;
  }

  if (style === "outline") {
    return variant === "primary"
      ? `${baseClasses} border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]`
      : `${baseClasses} border-2 border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:text-white`;
  }

  // ghost
  return variant === "primary"
    ? `${baseClasses} text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:bg-opacity-10`
    : `${baseClasses} text-[var(--color-secondary)] hover:bg-[var(--color-secondary)] hover:bg-opacity-10`;
}

// Get shadow class from brand kit
export function getShadowClass(shadow: BrandKit["style"]["shadow"]): string {
  const map = {
    none: "shadow-none",
    subtle: "shadow-sm",
    medium: "shadow-md",
    dramatic: "shadow-2xl",
  };
  return map[shadow];
}

// Default brand kit for new pages
export const defaultBrandKit: BrandKit = {
  colors: {
    primary: "#6366F1",
    secondary: "#3B82F6",
    accent: "#10B981",
    background: "#FFFFFF",
    surface: "#F3F4F6",
    text_primary: "#111827",
    text_secondary: "#6B7280",
    text_on_primary: "#FFFFFF",
  },
  typography: {
    font_heading: "Inter",
    font_body: "Inter",
    base_size: 16,
  },
  logo: {
    src: "",
    alt: "Logo",
  },
  style: {
    border_radius: "medium",
    button_style: "solid",
    shadow: "subtle",
  },
};
