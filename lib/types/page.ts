// Core types for Spoke landing pages based on PRD

export interface Page {
  id: string;
  slug: string;

  meta: {
    title: string;
    description: string;
    og_image?: string;
    favicon?: string;
  };

  brand_kit: BrandKit;
  sections: Section[];

  default_language: string;
  translations: {
    [language_code: string]: {
      sections: Section[];
      meta: {
        title: string;
        description: string;
      };
    };
  };

  settings: {
    custom_domain?: string;
    published: boolean;
    password_protection?: string;
    experiments: {
      enabled: boolean;
      auto_start: boolean;
      max_concurrent: number;
      auto_promote: boolean;
    };
  };

  created_at: string;
  updated_at: string;
  version: number;
  versions: PageVersion[];
}

export interface Section {
  id: string;
  component_type: ComponentType;
  variant_id: string;
  params: Record<string, any>;
  visibility: "visible" | "hidden";
  anchor_id?: string;
}

export type ComponentType =
  | "hero"
  | "social-proof"
  | "features"
  | "pricing"
  | "cta"
  | "faq"
  | "content"
  | "contact"
  | "nav"
  | "footer"
  | "typeform";

export interface BrandKit {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text_primary: string;
    text_secondary: string;
    text_on_primary: string;
  };

  typography: {
    font_heading: string;
    font_body: string;
    base_size: number;
  };

  logo: {
    src: string;
    alt: string;
    width?: number;
  };
  logo_dark?: {
    src: string;
    alt: string;
  };

  style: {
    border_radius: "none" | "small" | "medium" | "large" | "full";
    button_style: "solid" | "outline" | "ghost";
    shadow: "none" | "subtle" | "medium" | "dramatic";
  };
}

export interface PageVersion {
  version_number: number;
  snapshot: Page;
  created_at: string;
  change_summary: string;
}

export interface Experiment {
  id: string;
  page_id: string;
  section_id: string;
  status: "running" | "paused" | "completed" | "promoted";

  test_type: "headline" | "cta_text" | "cta_color" | "variant" | "image" | "subheadline";

  control: {
    id: string;
    params: Record<string, any>;
  };
  variants: Array<{
    id: string;
    params: Record<string, any>;
    hypothesis?: string;
  }>;

  traffic_split: Record<string, number>;

  results: {
    [variant_id: string]: {
      impressions: number;
      conversions: number;
      conversion_rate: number;
      confidence: number;
    };
  };

  conversion_event: {
    type: "cta_click" | "form_submit" | "scroll_to_section" | "time_on_page";
    target?: string;
    threshold?: number;
  };

  auto_promote: boolean;
  min_sample_size: number;
  confidence_threshold: number;

  created_at: string;
  started_at?: string;
  completed_at?: string;

  winner_id?: string;
  winner_summary?: string;
}

export interface ConversionEvent {
  id: string;
  page_id: string;
  experiment_id?: string;
  variant_id?: string;

  event_type: "page_view" | "cta_click" | "form_submit" | "scroll_depth";
  event_target?: string;
  event_value?: number;

  visitor_id: string;
  session_id: string;

  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;

  timestamp: string;
}

// Component parameter types
export interface CTAButton {
  label: string;
  action: "scroll_to_section" | "external_url" | "typeform_popup";
  target: string;
}

export interface TypeformEmbed {
  form_id: string;
  style: "inline" | "popup" | "slider";
}

export interface Media {
  type: "image" | "video";
  src: string;
  alt?: string;
  caption?: string;
}

export type IconName =
  | "check" | "x" | "arrow-right" | "arrow-left"
  | "star" | "heart" | "mail" | "phone" | "map-pin"
  | "user" | "users" | "building" | "briefcase"
  | "code" | "database" | "cloud" | "lock" | "shield"
  | "chart-bar" | "trending-up" | "zap" | "rocket"
  | "clock" | "calendar" | "credit-card" | "dollar-sign";
