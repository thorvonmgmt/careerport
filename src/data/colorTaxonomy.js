// Central Colour Taxonomy for Careerport
// Single source of truth across Homepage, Capsules, Search, Profiles, Assessment, Saved & Compare.

export const DOMAIN_THEMES = {
  humanities: {
    key: 'humanities',
    label: 'Humanities & Governance',
    accent: '#7c2d12',
    bg: '#faf6f0',
    ink: '#18181b',
    capsuleClass: 'capsule-humanities',
    badgeStyle: 'background:#faf6f0; color:#7c2d12; border:1px solid #d6c7b2;',
  },
  commerce: {
    key: 'commerce',
    label: 'Commerce & Enterprise',
    accent: '#92400e',
    bg: '#e7e5dd',
    ink: '#18181b',
    capsuleClass: 'capsule-commerce',
    badgeStyle: 'background:#e7e5dd; color:#18181b; border:1px solid #a8a29e;',
  },
  science: {
    key: 'science',
    label: 'Science, Tech & Medicine',
    accent: '#d4f637',
    bg: '#141413',
    ink: '#f4f4f0',
    capsuleClass: 'capsule-science',
    badgeStyle: 'background:#141413; color:#d4f637; border:1px solid #2e2e2b;',
  },
  unconventional: {
    key: 'unconventional',
    label: 'Creator, Media & Independent',
    accent: '#dc1b1b',
    bg: '#ffffff',
    ink: '#0a0a0a',
    capsuleClass: 'capsule-unconventional',
    badgeStyle: 'background:#dc1b1b; color:#ffffff; border:1px solid #0a0a0a;',
  },
};

const FIELD_TO_THEME = {
  'humanities-social': 'humanities',
  'law-legal': 'humanities',
  'government-public': 'humanities',
  'defence-intelligence': 'humanities',
  'media-journalism': 'humanities',
  'education-training': 'humanities',

  'finance-investment': 'commerce',
  'accounting-taxation': 'commerce',
  'economics': 'commerce',
  'business-management': 'commerce',
  'marketing-advertising': 'commerce',
  'sales-bd': 'commerce',
  'real-estate': 'commerce',

  'technology-computing': 'science',
  'artificial-intelligence': 'science',
  'engineering': 'science',
  'mathematics-statistics': 'science',
  'medicine-healthcare': 'science',
  'research-academia': 'science',
  'agriculture-food': 'science',
  'environment-sustainability': 'science',
  'aviation-aerospace': 'science',

  'content-creation': 'unconventional',
  'comedy-performing': 'unconventional',
  'film-entertainment': 'unconventional',
  'music-audio': 'unconventional',
  'gaming-esports': 'unconventional',
  'design-architecture': 'unconventional',
  'fashion-beauty': 'unconventional',
  'sports': 'unconventional',
  'hospitality-tourism': 'unconventional',
  'skilled-trades': 'unconventional',
  'entrepreneurship': 'unconventional',
  'freelancing-independent': 'unconventional',
  'emerging-future': 'science',
};

export function getThemeForField(fieldId) {
  const key = FIELD_TO_THEME[fieldId] || 'unconventional';
  return DOMAIN_THEMES[key];
}

export function getThemeForCareer(career) {
  const primary = getThemeForField(career.domain);
  const secondaryField = (career.fields || []).find(
    (f) => getThemeForField(f.fieldId).key !== primary.key
  );
  const secondary = secondaryField ? getThemeForField(secondaryField.fieldId) : null;
  return { primary, secondary };
}
