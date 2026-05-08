import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsCtaBanner extends Struct.ComponentSchema {
  collectionName: 'components_sections_cta_banners';
  info: {
    description: 'Closing call-to-action band with label + button.';
    displayName: 'CTA banner';
    icon: 'bullhorn';
  };
  attributes: {
    ctaHref: Schema.Attribute.String & Schema.Attribute.Required;
    ctaLabel: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_sections_faqs';
  info: {
    description: 'Inline FAQ section with question/answer pairs.';
    displayName: 'FAQ';
    icon: 'question';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.faq-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFeatureGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_grids';
  info: {
    description: 'Grid of feature cards. Used for service capability lists, value props, etc.';
    displayName: 'Feature grid';
    icon: 'apps';
  };
  attributes: {
    columns: Schema.Attribute.Enumeration<['2', '3', '4']> &
      Schema.Attribute.DefaultTo<'3'>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.feature-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    description: 'Top-of-page hero with headline, subhead, and a primary CTA.';
    displayName: 'Hero';
    icon: 'rocket';
  };
  attributes: {
    background: Schema.Attribute.Media<'images' | 'videos'>;
    ctaHref: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsMediaText extends Struct.ComponentSchema {
  collectionName: 'components_sections_media_text';
  info: {
    description: 'Two-up section: media (image or video) on one side, rich-text on the other. Covers CEO Message, Who We Are content, Our Values content, Long-term Vision content.';
    displayName: 'Media + text';
    icon: 'picture';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
    cta: Schema.Attribute.Component<'shared.cta', false>;
    eyebrow: Schema.Attribute.String;
    media: Schema.Attribute.Media<'images' | 'videos'>;
    mediaSide: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'left'>;
    theme: Schema.Attribute.Enumeration<['light', 'dark']> &
      Schema.Attribute.DefaultTo<'light'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsNumberedList extends Struct.ComponentSchema {
  collectionName: 'components_sections_numbered_lists';
  info: {
    description: 'Section of numbered rows with icons. Covers Key Sectors, Standards of Execution, Wells Group Lifecycle, What We Build.';
    displayName: 'Numbered list';
    icon: 'bulletList';
  };
  attributes: {
    closingBody: Schema.Attribute.Blocks;
    cta: Schema.Attribute.Component<'shared.cta', false>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.numbered-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsPartnerStats extends Struct.ComponentSchema {
  collectionName: 'components_sections_partner_stats';
  info: {
    description: 'Partner logo strip with a featured stat (value + label). Used as the recurring partner band on every page.';
    displayName: 'Partner stats';
    icon: 'handshake';
  };
  attributes: {
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    partners: Schema.Attribute.Relation<'oneToMany', 'api::partner.partner'>;
    statLabel: Schema.Attribute.String;
    statValue: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsPartners extends Struct.ComponentSchema {
  collectionName: 'components_sections_partners';
  info: {
    description: 'Logo strip of partner/customer logos. Pulls from the Partner collection.';
    displayName: 'Partners';
    icon: 'handshake';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    partners: Schema.Attribute.Relation<'oneToMany', 'api::partner.partner'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsRichBlock extends Struct.ComponentSchema {
  collectionName: 'components_sections_rich_blocks';
  info: {
    description: 'Generic title + body block. Body is Strapi blocks \u2014 sanitize when rendering.';
    displayName: 'Rich block';
    icon: 'paragraph';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
    eyebrow: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    imagePosition: Schema.Attribute.Enumeration<['left', 'right', 'center']> &
      Schema.Attribute.DefaultTo<'right'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsServiceCards extends Struct.ComponentSchema {
  collectionName: 'components_sections_service_cards';
  info: {
    description: 'Grid of service offering cards. Covers Digital Marketing services grid and Web Design approach cards.';
    displayName: 'Service cards';
    icon: 'grid';
  };
  attributes: {
    columns: Schema.Attribute.Enumeration<['2', '3', '4']> &
      Schema.Attribute.DefaultTo<'3'>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.service-card', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsStatsGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_stats_grids';
  info: {
    description: 'Headline stats arranged in 2/3/4 columns. Covers Operational Excellence and similar metric blocks.';
    displayName: 'Stats grid';
    icon: 'chartBar';
  };
  attributes: {
    columns: Schema.Attribute.Enumeration<['2', '3', '4']> &
      Schema.Attribute.DefaultTo<'4'>;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.stat-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_sections_testimonials';
  info: {
    description: 'Single customer quote with attribution.';
    displayName: 'Testimonial';
    icon: 'quote';
  };
  attributes: {
    authorName: Schema.Attribute.String & Schema.Attribute.Required;
    authorPhoto: Schema.Attribute.Media<'images'>;
    authorRole: Schema.Attribute.String;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    description: 'Reusable label + href pair for buttons and links.';
    displayName: 'CTA';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    variant: Schema.Attribute.Enumeration<['primary', 'secondary', 'ghost']> &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    description: 'Single Q&A used in inline FAQ sections.';
    displayName: 'FAQ item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Blocks & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_items';
  info: {
    description: 'Single feature/benefit row used in feature-grid sections.';
    displayName: 'Feature item';
    icon: 'list';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNavChild extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_children';
  info: {
    description: "Second-level nav link. Strapi components can't recurse, so this is a flat sub-item type.";
    displayName: 'Nav child';
    icon: 'link';
  };
  attributes: {
    description: Schema.Attribute.Text;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNavItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_items';
  info: {
    description: 'Top-level navigation item. Use children for dropdown groupings.';
    displayName: 'Nav item';
    icon: 'bulletList';
  };
  attributes: {
    children: Schema.Attribute.Component<'shared.nav-child', true>;
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNewsletter extends Struct.ComponentSchema {
  collectionName: 'components_shared_newsletters';
  info: {
    description: 'Newsletter signup band copy + form action. Used in the recurring NewsletterCta band on every page.';
    displayName: 'Newsletter';
    icon: 'envelope';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Subscribe'>;
    formActionUrl: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'you@example.com'>;
    subheading: Schema.Attribute.Text;
  };
}

export interface SharedNumberedItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_numbered_items';
  info: {
    description: 'Single numbered row used in numbered-list sections (sectors, standards, lifecycle phases, what-we-build steps).';
    displayName: 'Numbered item';
    icon: 'list';
  };
  attributes: {
    body: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    number: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 8;
      }>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Per-page SEO metadata. Localized \u2014 each locale has its own title/description.';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    keywords: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    noindex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedServiceCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_service_cards';
  info: {
    description: 'Single card in service-cards sections (Digital Marketing services, Web Design approach cards).';
    displayName: 'Service card';
    icon: 'grid';
  };
  attributes: {
    body: Schema.Attribute.Text;
    href: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    description: 'Social platform handle/url pair used in site settings + footer.';
    displayName: 'Social link';
    icon: 'earth';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['linkedin', 'x', 'facebook', 'instagram', 'youtube', 'github']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStatItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat_items';
  info: {
    description: 'Single value/label pair used in stats-grid sections.';
    displayName: 'Stat item';
    icon: 'chartBar';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    trend: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.cta-banner': SectionsCtaBanner;
      'sections.faq': SectionsFaq;
      'sections.feature-grid': SectionsFeatureGrid;
      'sections.hero': SectionsHero;
      'sections.media-text': SectionsMediaText;
      'sections.numbered-list': SectionsNumberedList;
      'sections.partner-stats': SectionsPartnerStats;
      'sections.partners': SectionsPartners;
      'sections.rich-block': SectionsRichBlock;
      'sections.service-cards': SectionsServiceCards;
      'sections.stats-grid': SectionsStatsGrid;
      'sections.testimonial': SectionsTestimonial;
      'shared.cta': SharedCta;
      'shared.faq-item': SharedFaqItem;
      'shared.feature-item': SharedFeatureItem;
      'shared.nav-child': SharedNavChild;
      'shared.nav-item': SharedNavItem;
      'shared.newsletter': SharedNewsletter;
      'shared.numbered-item': SharedNumberedItem;
      'shared.seo': SharedSeo;
      'shared.service-card': SharedServiceCard;
      'shared.social-link': SharedSocialLink;
      'shared.stat-item': SharedStatItem;
    }
  }
}
