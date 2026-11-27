import {
  ACADEMIC_STREAMS,
  FIELDS_TAXONOMY,
  ALL_CAREERS,
  getCareersForField,
  getFieldById,
} from '../data/careerDatabase.js';
import { getThemeForCareer } from '../data/colorTaxonomy.js';
import { renderToolsNav } from './toolsView.js';

const CORE_FOLDERS = [
  { id: 'humanities-social', tab: '01 · ARTS', title: 'Humanities', desc: 'Ideas, culture & society', style: 'folder-humanities', stream: 'Humanities / Arts' },
  { id: 'finance-investment', tab: '02 · CAPITAL', title: 'Finance', desc: 'Markets, banking & risk', style: 'folder-commerce', stream: 'Commerce' },
  { id: 'business-management', tab: '03 · STRATEGY', title: 'Commerce & Biz', desc: 'Management, ops & growth', style: 'folder-commerce', stream: 'Commerce' },
  { id: 'technology-computing', tab: '04 · SYSTEMS', title: 'Technology', desc: 'Software, cloud & security', style: 'folder-science', stream: 'Science' },
  { id: 'artificial-intelligence', tab: '05 · COMPUTE', title: 'AI & Data', desc: 'Models, math & discovery', style: 'folder-science', stream: 'Science' },
  { id: 'medicine-healthcare', tab: '06 · CLINICAL', title: 'Medicine', desc: 'Care, surgery & life science', style: 'folder-science', stream: 'Science' },
  { id: 'law-legal', tab: '07 · STATUTE', title: 'Law & Policy', desc: 'Justice, governance & rights', style: 'folder-humanities', stream: 'Humanities / Arts' },
  { id: 'research-academia', tab: '08 · LABS', title: 'Research', desc: 'Physics, bio & academia', style: 'folder-science', stream: 'Science' },
];

const LAYERED_COLLECTIONS = [
  { id: 'content-creation', tag: 'CREATOR ECONOMY', title: 'Content Creation', desc: 'YouTube, podcasts & channels', accent: 'layer-lime' },
  { id: 'comedy-performing', tag: 'STAGE & SCREEN', title: 'Comedy & Arts', desc: 'Stand-up, sketch & writing', accent: 'layer-cobalt' },
  { id: 'film-entertainment', tag: 'POST & CINEMA', title: 'Film & Editing', desc: 'Directing, editing & VFX', accent: 'layer-cyan' },
  { id: 'gaming-esports', tag: 'INTERACTIVE', title: 'Gaming & Esports', desc: 'Dev, pro play & testing', accent: 'layer-red' },
  { id: 'entrepreneurship', tag: 'VENTURES', title: 'Entrepreneurship', desc: 'SaaS, D2C & creator businesses', accent: 'layer-lime' },
  { id: 'freelancing-independent', tag: 'AUTONOMOUS', title: 'Independent Work', desc: 'Freelance, craft & consulting', accent: 'layer-cobalt' },
];

export function getCapsuleStyleClass(career) {
  return getThemeForCareer(career).primary.capsuleClass;
}

export function renderCompactCapsule(career, state, escapeHtml) {
  const isCompared = state.compareIds.includes(career.id);
  const isSaved = state.shortlistIds.includes(career.id);
  const { primary, secondary } = getThemeForCareer(career);
  const styleClass = primary.capsuleClass;
  const fieldName = getFieldById(career.domain)?.name || career.domain;
  const sub = career.fields[0]?.subcategory || career.industries[0] || '';
  const descriptor = career.specialisations.slice(0, 2).join(' · ') || career.employmentTypes[0];

  return `
    <article class="career-capsule ${styleClass}">
      <div class="capsule-top-row">
        <span class="capsule-meta" style="display:inline-flex; align-items:center; gap:6px;">
          <span class="domain-dot" style="background:${primary.accent};" title="${escapeHtml(primary.label)}"></span>
          ${secondary ? `<span class="domain-dot" style="background:${secondary.accent};" title="Interdisciplinary: ${escapeHtml(secondary.label)}"></span>` : ''}
          ${escapeHtml(fieldName)} · ${escapeHtml(sub)}
        </span>
        <div class="capsule-mini-actions">
          <button class="capsule-icon-btn" data-action="compare" data-id="${career.id}" title="Compare">
            ${isCompared ? '✓' : '+'}
          </button>
          <button class="capsule-icon-btn" data-action="shortlist" data-id="${career.id}" title="Save">
            ${isSaved ? '★' : '☆'}
          </button>
        </div>
      </div>
      <h3 class="capsule-title">${escapeHtml(career.title)}</h3>
      <p class="capsule-desc">${escapeHtml(descriptor)}</p>
      <button class="capsule-explore-btn" data-open-career="${career.id}">Explore Career →</button>
    </article>
  `;
}

export function renderUniverseExplorer(state, _unusedCardFn, escapeHtml) {
  const activeStream = state.universeStream || 'All';
  const activeFieldId = state.activeFolderId || null;
  const q = (state.universeSearch || '').trim().toLowerCase();

  // Determine if user is viewing a specific opened folder/stream/search or the Curated Archive overview
  const isFiltering = activeStream !== 'All' || Boolean(activeFieldId) || Boolean(q);

  let matchingCareers = ALL_CAREERS;
  if (activeFieldId) {
    matchingCareers = getCareersForField(activeFieldId);
  }
  if (activeStream !== 'All') {
    matchingCareers = matchingCareers.filter((c) => c.academicEligibility.includes(activeStream));
  }
  if (q) {
    matchingCareers = matchingCareers.filter((c) => {
      const blob = [
        c.title,
        ...c.specialisations,
        ...c.skills,
        ...c.tools,
        ...c.jobTitles,
        ...c.industries,
        ...c.recommendedDegrees.map((d) => d.name),
        ...c.fields.map((f) => `${getFieldById(f.fieldId)?.name || ''} ${f.subcategory}`),
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }

  const activeFieldObj = activeFieldId ? getFieldById(activeFieldId) : null;

  return `
    <div class="container">
      <!-- Archive Header & Tools -->
      <div class="archive-header">
        <div>
          <span class="micro-label">CAREERPORT ARCHIVE · ${ALL_CAREERS.length} PROFILES · ${FIELDS_TAXONOMY.length} FIELDS</span>
          <h1 class="serif-display archive-title">Explore Careers</h1>
        </div>
        <div class="archive-quick-links">
          <button class="btn btn-secondary btn-sm" data-nav="compare">Compare (${state.compareIds.length})</button>
          <button class="btn btn-secondary btn-sm" data-nav="roadmap">Saved (${state.shortlistIds.length})</button>
        </div>
      </div>

      ${renderToolsNav(null)}

      <!-- Prominent Search + Stream Entry Pills -->
      <div class="archive-search-bar">
        <input
          type="search"
          id="universe-search-input"
          class="search-input"
          placeholder="Search by profession, subject, skill, degree, or industry (e.g. Video Editor, Quantitative, MBBS, Figma)..."
          value="${escapeHtml(state.universeSearch || '')}"
        />
        ${
          isFiltering
            ? `<button class="btn btn-ghost btn-sm" id="universe-clear-all">← Back to Archive</button>`
            : ''
        }
      </div>

      <div class="filter-pills" style="margin-bottom:28px;">
        <button class="pill-btn ${activeStream === 'All' && !activeFieldId ? 'active' : ''}" data-universe-stream="All">
          All Archive
        </button>
        ${ACADEMIC_STREAMS.map(
          (st) => `
          <button class="pill-btn ${activeStream === st.name ? 'active' : ''}" data-universe-stream="${escapeHtml(st.name)}">
            ${escapeHtml(st.name)}
          </button>
        `
        ).join('')}
      </div>

      ${
        !isFiltering
          ? `
            <!-- STEP 1: CURATED FOLDER ARCHIVE -->
            <section class="archive-section">
              <div class="archive-section-head">
                <h2 class="archive-h2">Core Domain Folders</h2>
                <span class="micro-label">Select a folder to open its career capsules</span>
              </div>
              <div class="folder-grid">
                ${CORE_FOLDERS.map((fld) => {
                  const count = getCareersForField(fld.id).length;
                  return `
                    <button class="folder-capsule ${fld.style}" data-open-folder="${fld.id}">
                      <span class="folder-tab">${fld.tab}</span>
                      <div class="folder-body">
                        <div class="folder-title">${escapeHtml(fld.title)}</div>
                        <div class="folder-desc">${escapeHtml(fld.desc)}</div>
                        <div class="folder-foot">${count} careers →</div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </section>

            <!-- LAYERED CAPSULES: Unconventional & Creator Collections -->
            <section class="archive-section" style="margin-top:44px;">
              <div class="archive-section-head">
                <h2 class="archive-h2">Unconventional &amp; Creator Collections</h2>
                <span class="micro-label">Layered pathways outside traditional tracks</span>
              </div>
              <div class="layered-grid">
                ${LAYERED_COLLECTIONS.map((col) => {
                  const count = getCareersForField(col.id).length;
                  return `
                    <button class="layered-capsule ${col.accent}" data-open-folder="${col.id}">
                      <span class="layered-tag">${col.tag}</span>
                      <div class="layered-title">${escapeHtml(col.title)}</div>
                      <div class="layered-desc">${escapeHtml(col.desc)}</div>
                      <div class="layered-foot">${count} profiles →</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </section>

            <!-- ALL 35 FIELDS INDEX -->
            <section class="archive-section" style="margin-top:44px;">
              <div class="archive-section-head">
                <h2 class="archive-h2">Complete 35-Field Index</h2>
                <span class="micro-label">Open any field</span>
              </div>
              <div class="index-chip-grid">
                ${FIELDS_TAXONOMY.map((f) => {
                  const cnt = getCareersForField(f.id).length;
                  return `
                    <button class="index-field-pill" data-open-folder="${f.id}">
                      <span>${escapeHtml(f.name)}</span>
                      <span class="index-count">${cnt}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </section>
          `
          : `
            <!-- STEP 2: OPENED COLLECTION / FILTERED COMPACT CAPSULES -->
            <section class="archive-section">
              <div class="archive-collection-banner">
                <div>
                  <span class="micro-label">
                    ${activeFieldObj ? escapeHtml(activeFieldObj.group) : 'FILTERED COLLECTION'}
                  </span>
                  <h2 class="serif-display" style="margin:4px 0 0; font-size:1.75rem;">
                    ${activeFieldObj ? escapeHtml(activeFieldObj.name) : activeStream !== 'All' ? escapeHtml(activeStream) : 'Search Results'}
                  </h2>
                </div>
                <span class="badge badge-neutral">${matchingCareers.length} capsule${matchingCareers.length === 1 ? '' : 's'}</span>
              </div>

              ${
                activeFieldObj
                  ? `<div class="chip-list" style="margin-bottom:20px;">
                       ${activeFieldObj.subcategories.map((sub) => `<span class="chip">${escapeHtml(sub)}</span>`).join('')}
                     </div>`
                  : ''
              }

              ${
                matchingCareers.length === 0
                  ? `<div class="empty-box">
                       <h3>No career capsules match this filter</h3>
                       <p>Try clearing your search or returning to the Folder Archive.</p>
                     </div>`
                  : `<div class="capsule-grid">
                       ${matchingCareers.slice(0, state.universeLimit || 36).map((c) => renderCompactCapsule(c, state, escapeHtml)).join('')}
                     </div>
                     ${
                       matchingCareers.length > (state.universeLimit || 36)
                         ? `<div style="text-align:center; margin-top:24px;">
                              <button class="btn btn-secondary" id="universe-load-more">
                                Load More (${matchingCareers.length - (state.universeLimit || 36)} remaining)
                              </button>
                            </div>`
                         : ''
                     }`
              }
            </section>
          `
      }
    </div>
  `;
}
