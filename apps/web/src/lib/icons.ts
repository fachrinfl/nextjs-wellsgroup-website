// Hand-curated map of named icons exported by the design team.
// These replace the cryptic auto-generated `imgVectorXX` references
// from the original Figma export. Visual output is unchanged; this is
// purely a readability + maintainability pass.
export const icons = {
  // Social (Navbar top bar) — SVGs sourced from `temp/` and copied
  // into `public/icons/` so they scale crisply at any DPI.
  facebook: "/icons/bi-facebook.svg",
  linkedin: "/icons/mdi-linkedin.svg",
  xTwitter: "/icons/streamline-logos-x-twitter-logo-block.svg",
  instagram: "/icons/streamline-ultimate-instagram-logo-bold.svg",
  youtube: "/icons/mingcute-youtube-fill.svg",

  // Navbar contact bar
  helpCenter: "/icons/si-help-line.svg",
  language: "/icons/material-symbols-light-language.svg",
  phone: "/icons/mynaui-telephone-call.svg",

  // Generic UI
  arrowDown: "/icons/iconamoon-arrow-down-2.png",
  arrowRight: "/icons/iconoir-arrow-right.png",
  quote: "/icons/iconoir-quote-solid.png",
  minus: "/icons/line-md-minus.png",
  plus: "/icons/ic-round-plus.png",
  eyeStar: "/icons/tabler-eye-star.svg",

  // Service icons — gradient SVGs sourced from `temp/` for the
  // Cross-Service Ecosystem carousel (rendered inside 84×84 circle
  // outlines per Figma 538:5610)
  webDesign: "/icons/streamline-plump-browser-website-1.svg",
  seo: "/icons/streamline-ultimate-seo-search-graph.svg",
  digitalMarketing: "/icons/service-icons-1.svg",
  ppcClick: "/icons/mynaui-mouse-pointer-click.svg",
  aiSearchLine: "/icons/si-ai-search-line.svg",
  socialMediaMarketing: "/icons/marketing-advertising.svg",
  socialMediaAdvertising: "/icons/advertising-discount.svg",
  linkBuilding: "/icons/link-svgrepo.svg",
  ecommerceMarketing: "/icons/ecommerce-shopping.svg",

  // AI/Brand logos
  geminiAi: "/icons/mingcute-google-gemini-line.svg",
  aiSearch: "/icons/mingcute-search-2-ai-line.svg",
  openAi: "/icons/ph-open-ai-logo-light.svg",

  // Footer contact icons
  mail: "/icons/mail.svg",

  // Footer-specific icons — white-tinted social icons + grey contact
  // glyphs taken from `/temp` so they read on the dark footer
  // background. The TopBar still uses the gray social icons above.
  footerFacebook: "/icons/footer-facebook.svg",
  footerLinkedin: "/icons/footer-linkedin.svg",
  footerXTwitter: "/icons/footer-x-twitter.svg",
  footerInstagram: "/icons/footer-instagram.svg",
  footerYoutube: "/icons/footer-youtube.svg",
  footerMail: "/icons/footer-mail.svg",
  footerPhone: "/icons/footer-phone.svg",

  // Gradient-tinted filled circle with checkmark — used in
  // Cross-Industry Capability's "We focus on:" bullet list.
  checkGradient: "/icons/check-gradient.svg",

  // Unified Ecosystem Architecture pillar icons (gradient-tinted SVGs)
  ecosystemSoftwareDevelopment: "/icons/ecosystem-software-development.svg",
  ecosystemBusinessSystems: "/icons/ecosystem-business-systems.svg",
  ecosystemDigitalGrowth: "/icons/ecosystem-digital-growth.svg",
  ecosystemBpoOperations: "/icons/ecosystem-bpo-operations.svg",

  // Lifecycle (Audit → Operation) phase icons — 4 mono SVGs
  lifecycleDiscovery: "/icons/lifecycle-discovery.svg",
  lifecycleRoadmap: "/icons/lifecycle-roadmap.svg",
  lifecycleDeployment: "/icons/lifecycle-deployment.svg",
  lifecycleArchitecture: "/icons/lifecycle-architecture.svg",

  // Ownership Over Delivery — X (traditional model) and check (operator model)
  ownershipX: "/icons/ownership-x.svg",
  ownershipCheck: "/icons/ownership-check.svg",

  // Web Design & Development page icons
  wdSpeed: "/icons/wd-speed.svg",
  wdFlag: "/icons/wd-flag.svg",
  wdSystemsThinking: "/icons/wd-systems-thinking.svg",

  // Who We Are — 3 column icons for "Moving Beyond the Agency Model"
  wwaEngineeringPurpose: "/icons/wwa-engineering-purpose.svg",
  wwaOperationalOwnership: "/icons/wwa-operational-ownership.svg",
  wwaScalableInfrastructure: "/icons/wwa-scalable-infrastructure.svg",

  // What We Build — 7 system-development category icons (gray stroke,
  // sit inside `border-[#0f0f0f] rounded-[64px]` 64×64 chips per Figma)
  wbEnterpriseWeb: "/icons/wb-enterprise-web.svg",
  wbOperationalWeb: "/icons/wb-operational-web.svg",
  wbMobile: "/icons/wb-mobile.svg",
  wbCustomLogic: "/icons/wb-custom-logic.svg",
  wbCrmErp: "/icons/wb-crm-erp.svg",
  wbAutomation: "/icons/wb-automation.svg",
  wbBpo: "/icons/wb-bpo.svg",

  // Key Sectors of Operation row icons (gradient-tinted SVGs)
  sectorsTransportation: "/icons/sectors-transportation.svg",
  sectorsSaas: "/icons/sectors-saas.svg",
  sectorsMedia: "/icons/sectors-media.svg",
  sectorsProfessionalServices: "/icons/sectors-professional-services.svg",
  sectorsEducation: "/icons/sectors-education.svg",

  // Standards of Execution row icons (gradient-tinted SVGs)
  standardsDocument: "/icons/standards-document.svg",
  standardsApi: "/icons/standards-api.svg",
  standardsMonitoring: "/icons/standards-monitoring.svg",
  standardsAgile: "/icons/standards-agile.svg",

  // AI SEO page — 4 icons (24×24, rendered inside a 64×64 outlined
  // circle) for the AI SEO Capabilities section.
  aiModeIcon: "/icons/ai-mode.svg",
  aiOverviewsIcon: "/icons/ai-overviews.svg",
  chatgptSearchIcon: "/icons/chatgpt-search.svg",
  geminiSearchIcon: "/icons/gemini-search.svg",

  // Franchise SEO page — 6 icons (24×24, rendered inside a 64×64
  // outlined circle) for the "Build a Community" horizontal-row
  // section.
  franchiseMobileIcon: "/icons/franchise-mobile.svg",
  franchiseEcommerceIcon: "/icons/franchise-ecommerce.svg",
  franchiseReviewIcon: "/icons/franchise-review.svg",
  franchiseFullServiceIcon: "/icons/franchise-full-service.svg",
  franchiseContentOptIcon: "/icons/franchise-content-opt.svg",
  franchiseLandingIcon: "/icons/franchise-landing.svg",

  // Search Engine Marketing page — 6 icons (24×24, rendered inside a
  // 64×64 outlined circle) for the "Key Advantages of PPC SEM"
  // numbered horizontal-row section.
  semRecognitionIcon: "/icons/sem-recognition.svg",
  semConversionIcon: "/icons/sem-conversion.svg",
  semTargetingIcon: "/icons/sem-targeting.svg",
  semCampaignIcon: "/icons/sem-campaign.svg",
  semGrowthIcon: "/icons/sem-growth.svg",
  semOrganicIcon: "/icons/sem-organic.svg",

  // Contact Us page — outlined icons for the location cards (pin /
  // phone / email), all rendered inside a magenta-bordered circle.
  contactLocationPin: "/icons/weui-location-outlined.svg",
  contactPhoneCircle: "/icons/marketeq-phone.svg",
  contactEmailCircle: "/icons/formkit-email.svg",

  // Branding Services page — six 32×32 value-prop icons (mixed
  // line/duotone iconography sourced from Iconify libraries).
  brandingStandingOut: "/icons/stash-thumb-up-duotone.svg",
  brandingBuildingCohesion: "/icons/icon-park-upload-web.svg",
  brandingConnectingAudiences: "/icons/fluent-person-link.svg",
  brandingBoostingRecognition: "/icons/streamline-sound-recognition-search.svg",
  brandingBuildingTrust: "/icons/si-fact-check-line.svg",
  brandingStayingRelevant: "/icons/material-symbols-update-rounded.svg",

  // Partner / system logos
  aws: "/icons/aws-logo.png",
  shopify1: "/icons/partner-logo-shopify-colour-1.png",
  shopify2: "/icons/partner-logo-shopify-colour-2.png",
  metaBusinessPartner: "/icons/meta-business-partner.png",
} as const;

export type IconKey = keyof typeof icons;
