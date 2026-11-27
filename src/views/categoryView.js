import { ALL_CAREERS, getFieldById } from '../data/careerDatabase.js';
import { renderCompactCapsule } from './universeExplorer.js';
import { renderToolsNav } from './toolsView.js';

const CATEGORY_CONFIG = {
  humanities: {
    num: '01',
    title: 'Humanities',
    subtitle: 'Psychology, law, economics, literature, history, policy, and interdisciplinary paths.',
    accent: '#7c2d12',
    fields: ['humanities-social', 'law-legal', 'economics', 'government-public', 'media-journalism', 'education-training'],
    matchFn: (c) =>
      c.academicEligibility.includes('Humanities / Arts') &&
      ['humanities-social', 'law-legal', 'economics', 'government-public', 'media-journalism', 'education-training'].includes(c.domain),
  },
  science: {
    num: '02',
    title: 'Science',
    subtitle: 'PCM, PCB, and PCMB pathways across engineering, medicine, AI, mathematics, research, and aviation.',
    accent: '#0369a1',
    fields: ['engineering', 'technology-computing', 'artificial-intelligence', 'mathematics-statistics', 'medicine-healthcare', 'research-academia', 'agriculture-food', 'environment-sustainability', 'aviation-aerospace'],
    matchFn: (c) =>
      c.academicEligibility.includes('Science') &&
      ['engineering', 'technology-computing', 'artificial-intelligence', 'mathematics-statistics', 'medicine-healthcare', 'research-academia', 'agriculture-food', 'environment-sustainability', 'aviation-aerospace'].includes(c.domain),
  },
  commerce: {
    num: '03',
    title: 'Commerce',
    subtitle: 'Accounting, finance, investment banking, economics, business management, marketing, sales, and real estate.',
    accent: '#b45309',
    fields: ['finance-investment', 'accounting-taxation', 'economics', 'business-management', 'marketing-advertising', 'sales-bd', 'real-estate'],
    matchFn: (c) =>
      ['finance-investment', 'accounting-taxation', 'economics', 'business-management', 'marketing-advertising', 'sales-bd', 'real-estate'].includes(c.domain),
  },
  unconventional: {
    num: '04',
    title: 'Unconventional',
    subtitle: 'Content creation, video editing, comedy, filmmaking, gaming, music, freelancing, and entrepreneurship.',
    accent: '#dc1b1b',
    fields: ['content-creation', 'comedy-performing', 'film-entertainment', 'gaming-esports', 'music-audio', 'freelancing-independent', 'entrepreneurship', 'emerging-future'],
    matchFn: (c) =>
      ['content-creation', 'comedy-performing', 'film-entertainment', 'gaming-esports', 'music-audio', 'freelancing-independent', 'entrepreneurship', 'emerging-future'].includes(c.domain),
  },
  portfolio: {
    num: '05',
    title: 'Portfolio / Talent-Based',
    subtitle: 'Careers where demonstrated ability, creative output, performance, or a strong portfolio drives entry.',
    accent: '#ea580c',
    fields: ['design-architecture', 'film-entertainment', 'content-creation', 'comedy-performing', 'music-audio', 'fashion-beauty', 'media-journalism', 'freelancing-independent'],
    matchFn: (c) => {
      const text = `${c.title} ${c.subdomain} ${c.educationAndPathways.legallyRequired} ${c.employmentTypes.join(' ')}`.toLowerCase();
      return (
        ['design-architecture', 'film-entertainment', 'content-creation', 'comedy-performing', 'music-audio', 'fashion-beauty', 'freelancing-independent'].includes(c.domain) ||
        text.includes('portfolio') ||
        text.includes('photographer') ||
        text.includes('illustrator') ||
        text.includes('writer') ||
        text.includes('actor')
      );
    },
  },
};

export function renderCategoryView(state, escapeHtml) {
  const slug = state.activeCategorySlug || 'humanities';
  const cfg = CATEGORY_CONFIG[slug] || CATEGORY_CONFIG.humanities;
  const subField = state.categoryFieldFilter || 'All';
  const sciCombo = state.categoryComboFilter || 'All';
  const q = (state.categorySearch || '').trim().toLowerCase();

  let list = ALL_CAREERS.filter(cfg.matchFn);

  if (subField !== 'All') {
    list = list.filter((c) => c.fields.some((f) => f.fieldId === subField));
  }

  if (slug === 'science' && sciCombo !== 'All') {
    list = list.filter((c) => {
      if (sciCombo === 'PCMB') return ['PCM', 'PCB', 'PCMB'].includes(c.scienceCombo) || c.scienceCombo === 'Not required';
      return c.scienceCombo.includes(sciCombo) || c.scienceCombo === 'Not required';
    });
  }

  if (q) {
    list = list.filter((c) =>
      [c.title, c.subdomain, ...c.specialisations, ...c.skills, ...c.jobTitles]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }

  const limit = state.categoryLimit || 36;

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Category breadcrumb">
        <button class="crumb-btn" data-nav="home">← Home</button>
        <span class="crumb-sep">›</span>
        <button class="crumb-btn" data-nav="universe">Explore Careers</button>
        <span class="crumb-sep">›</span>
        <span class="crumb-current">${cfg.num} · ${escapeHtml(cfg.title)}</span>
      </nav>

      <section class="category-banner" style="border-top: 5px solid ${cfg.accent};">
        <div>
          <span class="micro-label">CATEGORY ${cfg.num} · ${list.length} MATCHING PROFILES</span>
          <h1 class="serif-display" style="font-size:clamp(2rem, 4vw, 3rem); margin:6px 0 8px;">${escapeHtml(cfg.title)}</h1>
          <p class="section-sub" style="max-width:680px;">${escapeHtml(cfg.subtitle)}</p>
        </div>

        ${
          slug === 'portfolio'
            ? `<div class="portfolio-clarity-box">
                 <strong>Degrees: Useful vs. Optional vs. Required</strong> — Most visual art, photography, writing, comedy, music, and UX design roles are <em>portfolio-first</em> (degrees are useful for networks &amp; craft, not legally required). Exceptions like <strong>Architecture (B.Arch + COA)</strong> require statutory licensing.
               </div>`
            : ''
        }
      </section>

      ${renderToolsNav(null)}

      <div class="toolbar">
        <input
          type="search"
          id="category-search-input"
          class="search-input"
          placeholder="Search inside ${escapeHtml(cfg.title)}..."
          value="${escapeHtml(state.categorySearch || '')}"
        />
        ${
          slug === 'science'
            ? `<div class="filter-pills">
                 ${['All', 'PCM', 'PCB', 'PCMB'].map(
                   (cb) => `
                   <button class="pill-btn ${sciCombo === cb ? 'active' : ''}" data-cat-combo="${cb}">${cb === 'All' ? 'All Science' : cb}</button>
                 `
                 ).join('')}
               </div>`
            : ''
        }
      </div>

      <div class="filter-pills" style="margin-bottom:24px;">
        <button class="pill-btn ${subField === 'All' ? 'active' : ''}" data-cat-field="All">All ${escapeHtml(cfg.title)}</button>
        ${cfg.fields
          .map((fId) => {
            const fObj = getFieldById(fId);
            if (!fObj) return '';
            return `
            <button class="pill-btn ${subField === fId ? 'active' : ''}" data-cat-field="${fId}">
              ${escapeHtml(fObj.name)}
            </button>
          `;
          })
          .join('')}
      </div>

      ${
        list.length === 0
          ? `<div class="empty-box"><h3>No matching careers in this filter</h3></div>`
          : `<div class="capsule-grid">
               ${list.slice(0, limit).map((c) => renderCompactCapsule(c, state, escapeHtml)).join('')}
             </div>
             ${
               list.length > limit
                 ? `<div style="text-align:center; margin-top:24px;">
                      <button class="btn btn-secondary" id="category-load-more">
                        Load More (${list.length - limit} remaining)
                      </button>
                    </div>`
                 : ''
             }`
      }
    </div>
  `;
}
