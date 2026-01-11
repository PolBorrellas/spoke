import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { getBorderRadiusClass, getButtonStyleClasses } from "@/lib/utils/brand-kit";
import { BrandKit, CTAButton } from "@/lib/types/page";

interface NavLink {
  label: string;
  href: string;
}

interface NavParams {
  logo?: {
    src: string;
    alt: string;
    href?: string;
  };
  links?: NavLink[];
  cta?: CTAButton;
}

interface NavProps {
  variant: string;
  params: NavParams;
  brandKit: BrandKit;
  onCTAClick?: (cta: CTAButton) => void;
}

export function Nav({ variant, params, brandKit, onCTAClick }: NavProps) {
  const borderRadius = getBorderRadiusClass(brandKit.style.border_radius);
  const primaryButtonClass = getButtonStyleClasses(brandKit.style.button_style, "primary");

  const handleLinkClick = (href: string, e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCTAClick = () => {
    if (params.cta) {
      onCTAClick?.(params.cta);
    }
  };

  // Simple variant
  if (variant === "nav-simple" || !variant) {
    return (
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-12">
              {params.logo && params.logo.src && (
                <a href={params.logo.href || "/"} className="flex items-center">
                  <Image
                    src={params.logo.src}
                    alt={params.logo.alt}
                    width={120}
                    height={40}
                    className="h-8 w-auto"
                  />
                </a>
              )}
              {params.links && params.links.length > 0 && (
                <div className="hidden md:flex items-center gap-8">
                  {params.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      onClick={(e) => handleLinkClick(link.href, e)}
                      className="text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition font-medium"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {params.cta && (
              <button
                onClick={handleCTAClick}
                className={cn(primaryButtonClass, borderRadius)}
              >
                {params.cta.label}
              </button>
            )}
          </div>
        </div>
      </nav>
    );
  }

  // Minimal variant
  if (variant === "nav-minimal") {
    return (
      <nav className="py-6 px-6">
        <div className="max-w-7xl mx-auto">
          {params.logo && params.logo.src && (
            <a href={params.logo.href || "/"} className="inline-block">
              <Image
                src={params.logo.src}
                alt={params.logo.alt}
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </a>
          )}
        </div>
      </nav>
    );
  }

  // Default
  return (
    <nav className="py-4 px-6 border-b">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {params.logo && <div>{params.logo.alt}</div>}
        {params.links && (
          <div className="flex gap-6">
            {params.links.map((link, index) => (
              <a key={index} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
