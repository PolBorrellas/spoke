import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { BrandKit } from "@/lib/types/page";

interface FooterColumn {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

interface FooterParams {
  logo?: {
    src: string;
    alt: string;
  };
  columns?: FooterColumn[];
  social_links?: Array<{
    platform: string;
    url: string;
  }>;
  copyright?: string;
  legal_links?: Array<{
    label: string;
    href: string;
  }>;
}

interface FooterProps {
  variant: string;
  params: FooterParams;
  brandKit: BrandKit;
}

export function Footer({ variant, params, brandKit }: FooterProps) {
  // Simple variant
  if (variant === "footer-simple" || variant === "footer-minimal") {
    return (
      <footer className="py-12 px-6 bg-[var(--color-surface)] border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              {params.logo && params.logo.src && (
                <Image
                  src={params.logo.src}
                  alt={params.logo.alt}
                  width={100}
                  height={32}
                  className="h-6 w-auto"
                />
              )}
              {params.copyright && (
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {params.copyright}
                </p>
              )}
            </div>
            <div className="flex items-center gap-6">
              {params.legal_links?.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Columns variant
  if (variant === "footer-columns") {
    return (
      <footer className="py-16 px-6 bg-[var(--color-surface)] border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              {params.logo && params.logo.src && (
                <Image
                  src={params.logo.src}
                  alt={params.logo.alt}
                  width={120}
                  height={40}
                  className="h-8 w-auto mb-4"
                />
              )}
            </div>
            {params.columns?.map((column, index) => (
              <div key={index}>
                <h3 className="font-bold text-[var(--color-text-primary)] mb-4">
                  {column.heading}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
            {params.copyright && (
              <p className="text-sm text-[var(--color-text-secondary)]">
                {params.copyright}
              </p>
            )}
            {params.legal_links && params.legal_links.length > 0 && (
              <div className="flex gap-6">
                {params.legal_links.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </footer>
    );
  }

  // Default
  return (
    <footer className="py-8 px-6 bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm text-gray-600">{params.copyright}</p>
      </div>
    </footer>
  );
}
