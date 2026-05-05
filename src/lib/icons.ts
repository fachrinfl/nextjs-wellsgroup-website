// Hand-curated map of named icons exported by the design team.
// These replace the cryptic auto-generated `imgVectorXX` references
// from the original Figma export. Visual output is unchanged; this is
// purely a readability + maintainability pass.
export const icons = {
  // Social (Navbar top bar)
  facebook: "/icons/bi-facebook.png",
  linkedin: "/icons/mdi-linkedin.png",
  xTwitter: "/icons/streamline-logos-x-twitter-logo-block.png",
  instagram: "/icons/streamline-ultimate-instagram-logo-bold.png",
  youtube: "/icons/mingcute-youtube-fill.png",

  // Navbar contact bar
  helpCenter: "/icons/si-help-line.png",
  language: "/icons/material-symbols-light-language.png",
  phone: "/icons/mynaui-telephone-call.png",

  // Generic UI
  arrowDown: "/icons/iconamoon-arrow-down-2.png",
  arrowRight: "/icons/iconoir-arrow-right.png",
  quote: "/icons/iconoir-quote-solid.png",
  minus: "/icons/line-md-minus.png",
  plus: "/icons/ic-round-plus.png",
  eyeStar: "/icons/tabler-eye-star.png",

  // Service icons
  webDesign: "/icons/streamline-plump-browser-website-1.png",
  seo: "/icons/streamline-ultimate-seo-search-graph.png",
  digitalMarketing: "/icons/service-icons-1.png",

  // AI/Brand logos
  geminiAi: "/icons/mingcute-google-gemini-line.png",
  aiSearch: "/icons/mingcute-search-2-ai-line.png",
  openAi: "/icons/ph-open-ai-logo-light.png",

  // Partner / system logos
  aws: "/icons/aws-logo.png",
  shopify1: "/icons/partner-logo-shopify-colour-1.png",
  shopify2: "/icons/partner-logo-shopify-colour-2.png",
  metaBusinessPartner: "/icons/meta-business-partner.png",
} as const;

export type IconKey = keyof typeof icons;
