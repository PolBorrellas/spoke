import { Page } from "@/lib/types/page";
import { defaultBrandKit } from "@/lib/utils/brand-kit";

export const demoPage: Page = {
  id: "demo-001",
  slug: "demo-landing",

  meta: {
    title: "Acme - The Best Solution for Your Business",
    description: "Transform your workflow with our innovative platform.",
  },

  brand_kit: defaultBrandKit,

  sections: [
    {
      id: "nav-1",
      component_type: "nav",
      variant_id: "nav-simple",
      params: {
        links: [
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
          { label: "Contact", href: "#contact" },
        ],
        cta: {
          label: "Get Started",
          action: "external_url" as const,
          target: "#",
        },
      },
      visibility: "visible",
    },
    {
      id: "hero-1",
      component_type: "hero",
      variant_id: "hero-centered",
      params: {
        headline: "Build Better Products Faster",
        subheadline: "The all-in-one platform that helps teams ship products customers love.",
        cta_primary: {
          label: "Start Free Trial",
          action: "external_url" as const,
          target: "#",
        },
        cta_secondary: {
          label: "See How It Works",
          action: "scroll_to_section" as const,
          target: "#features",
        },
      },
      visibility: "visible",
      anchor_id: "hero",
    },
    {
      id: "features-1",
      component_type: "features",
      variant_id: "features-grid",
      params: {
        heading: "Everything You Need to Succeed",
        subheading: "Powerful features designed to help you work smarter, not harder.",
        features: [
          {
            title: "Lightning Fast",
            description: "Optimized for speed and performance. Your pages load in milliseconds.",
            icon: "zap",
          },
          {
            title: "Fully Responsive",
            description: "Beautiful on every device. Desktop, tablet, or mobile.",
            icon: "smartphone",
          },
          {
            title: "SEO Optimized",
            description: "Built-in SEO best practices to help you rank higher in search.",
            icon: "trending-up",
          },
          {
            title: "Analytics Built-In",
            description: "Track visitor behavior and conversions without third-party tools.",
            icon: "chart-bar",
          },
          {
            title: "Secure & Reliable",
            description: "Bank-level security with 99.9% uptime guaranteed.",
            icon: "shield",
          },
          {
            title: "24/7 Support",
            description: "Our team is always here to help you succeed.",
            icon: "heart",
          },
        ],
      },
      visibility: "visible",
      anchor_id: "features",
    },
    {
      id: "pricing-1",
      component_type: "pricing",
      variant_id: "pricing-tiers",
      params: {
        heading: "Simple, Transparent Pricing",
        subheading: "Choose the plan that's right for you. No hidden fees.",
        plans: [
          {
            name: "Starter",
            price: "$29",
            price_subtext: "per month",
            description: "Perfect for individuals and small teams",
            features: [
              "Up to 3 projects",
              "Basic analytics",
              "Email support",
              "1 GB storage",
            ],
            cta_label: "Start Free Trial",
            cta_action: "external_url" as const,
            cta_target: "#",
          },
          {
            name: "Professional",
            price: "$79",
            price_subtext: "per month",
            description: "For growing businesses",
            features: [
              "Unlimited projects",
              "Advanced analytics",
              "Priority support",
              "10 GB storage",
              "Custom domain",
              "A/B testing",
            ],
            cta_label: "Start Free Trial",
            cta_action: "external_url" as const,
            cta_target: "#",
            is_highlighted: true,
            highlight_label: "Most Popular",
          },
          {
            name: "Enterprise",
            price: "Custom",
            price_subtext: "contact us",
            description: "For large organizations",
            features: [
              "Everything in Pro",
              "Dedicated support",
              "Unlimited storage",
              "Custom integrations",
              "SLA guarantee",
              "Training & onboarding",
            ],
            cta_label: "Contact Sales",
            cta_action: "external_url" as const,
            cta_target: "#",
          },
        ],
      },
      visibility: "visible",
      anchor_id: "pricing",
    },
    {
      id: "cta-1",
      component_type: "cta",
      variant_id: "cta-centered",
      params: {
        headline: "Ready to Get Started?",
        subheadline: "Join thousands of teams already building with our platform.",
        cta_primary: {
          label: "Start Your Free Trial",
          action: "external_url" as const,
          target: "#",
        },
      },
      visibility: "visible",
      anchor_id: "contact",
    },
    {
      id: "footer-1",
      component_type: "footer",
      variant_id: "footer-simple",
      params: {
        copyright: "© 2026 Acme Inc. All rights reserved.",
        legal_links: [
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms" },
        ],
      },
      visibility: "visible",
    },
  ],

  default_language: "en",
  translations: {},

  settings: {
    published: false,
    experiments: {
      enabled: false,
      auto_start: false,
      max_concurrent: 2,
      auto_promote: true,
    },
  },

  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  version: 1,
  versions: [],
};
