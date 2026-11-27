import {
  ACADEMIC_STREAMS,
  FIELDS_TAXONOMY,
  ALL_CAREERS,
  getCareerById,
  getFieldById,
} from './data/careerDatabase.js';
import { QUESTIONS, evaluateAssessment } from './data/assessment.js';
import { renderUniverseExplorer, renderCompactCapsule } from './views/universeExplorer.js';
import { renderHomeView } from './views/homeView.js';
import { renderCareerPage } from './views/careerPage.js';
import { renderSearchView } from './views/searchView.js';
import { renderResearchView } from './views/researchView.js';
import { renderToolsView } from './views/toolsView.js';
import { renderCategoryView } from './views/categoryView.js';
import { getThemeForCareer } from './data/colorTaxonomy.js';

const STORAGE_KEY = 'careerport_universe_v1';

const DEFAULT_FILTERS = {
  stream: 'All',
  scienceCombo: 'All',
  fieldId: 'All',
  industry: 'All',
  employmentType: 'All',
};

const state = {
  view: 'home',
  activeCareerId: null,
  careerTab: 'overview',
  activeFolderId: null,
  universeStream: 'All',
  universeGroup: 'All Groups',
  universeSearch: '',
  universeLimit: 36,
  expandedFields: {},
  searchQuery: '',
  searchLimit: 36,
  searchFilters: { ...DEFAULT_FILTERS },
  activeTool: 'degrees',
  toolDegreeId: 'btech-be',
  toolSkillId: 'coding',
  roadmapStage: 'Class 11–12',
  roadmapTargetId: 'ai-ml-engineer',
  eligStream: 'Science',
  eligCombo: 'PCM',
  altTargetId: 'medical-doctor',
  examSearch: '',
  activeCategorySlug: 'humanities',
  categoryFieldFilter: 'All',
  categoryComboFilter: 'All',
  categorySearch: '',
  categoryLimit: 36,
  quizIndex: 0,
  answers: {},
  assessmentResult: null,
  compareIds: ['video-editor', 'financial-analyst', 'ai-ml-engineer'],
  shortlistIds: ['youtube-creator', 'ux-ui-designer'],
  completedSteps: {},
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.compareIds)) state.compareIds = saved.compareIds.slice(0, 4);
    if (Array.isArray(saved.shortlistIds)) state.shortlistIds = saved.shortlistIds;
    if (saved.answers && typeof saved.answers === 'object') state.answers = saved.answers;
    if (saved.completedSteps && typeof saved.completedSteps === 'object') state.completedSteps = saved.completedSteps;
    if (saved.assessmentResult) state.assessmentResult = saved.assessmentResult;
  } catch {
    // Ignore corrupt localStorage
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        compareIds: state.compareIds,
        shortlistIds: state.shortlistIds,
        answers: state.answers,
        completedSteps: state.completedSteps,
        assessmentResult: state.assessmentResult,
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

function updateNavBadges() {
  const compareEl = document.getElementById('compare-count');
  const shortlistEl = document.getElementById('shortlist-count');
  if (compareEl) compareEl.textContent = String(state.compareIds.length);
  if (shortlistEl) shortlistEl.textContent = String(state.shortlistIds.length);

  document.querySelectorAll('.nav-link').forEach((btn) => {
    const isActive =
      btn.dataset.nav === state.view ||
      (state.view === 'career' && btn.dataset.nav === 'universe');
    btn.classList.toggle('active', isActive);
  });
}

function syncHash() {
  let targetHash = `#${state.view}`;
  if (state.view === 'career' && state.activeCareerId) {
    targetHash = `#career/${state.activeCareerId}`;
  } else if (state.view === 'tools') {
    targetHash = `#tools/${state.activeTool || 'degrees'}`;
  } else if (state.view === 'category') {
    targetHash = `#category/${state.activeCategorySlug || 'humanities'}`;
  }
  if (window.location.hash !== targetHash) {
    history.replaceState(null, '', targetHash);
  }
}

function applyHash() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home') {
    state.view = 'home';
  } else if (hash.startsWith('career/')) {
    const id = hash.slice('career/'.length);
    if (getCareerById(id)) {
      state.view = 'career';
      state.activeCareerId = id;
    }
  } else if (hash.startsWith('tools/')) {
    state.view = 'tools';
    state.activeTool = hash.slice('tools/'.length) || 'degrees';
  } else if (hash.startsWith('category/')) {
    state.view = 'category';
    state.activeCategorySlug = hash.slice('category/'.length) || 'humanities';
  } else if (['universe', 'search', 'assessment', 'compare', 'roadmap', 'research'].includes(hash)) {
    state.view = hash;
  }
}

function navigate(view, options = {}) {
  state.view = view;
  if (options.universeStream) {
    state.universeStream = options.universeStream;
    state.activeFolderId = null;
  }
  if (options.universeField) state.activeFolderId = options.universeField;
  syncHash();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCareerPage(careerId) {
  const career = getCareerById(careerId);
  if (!career) return;
  state.view = 'career';
  state.activeCareerId = careerId;
  state.careerTab = 'overview';
  syncHash();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleCompare(id) {
  const idx = state.compareIds.indexOf(id);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
    showToast('Removed from comparison.');
  } else {
    if (state.compareIds.length >= 4) {
      showToast('You can compare up to 4 careers at once.');
      return;
    }
    state.compareIds.push(id);
    showToast('Added to comparison.');
  }
  saveState();
  render();
}

function toggleShortlist(id) {
  const idx = state.shortlistIds.indexOf(id);
  if (idx >= 0) {
    state.shortlistIds.splice(idx, 1);
    showToast('Removed from Saved Collection.');
  } else {
    state.shortlistIds.push(id);
    showToast('Saved to Collection.');
  }
  saveState();
  render();
}

function renderCareerCard(career, extraMatch = null) {
  const isCompared = state.compareIds.includes(career.id);
  const isSaved = state.shortlistIds.includes(career.id);
  const fieldName = getFieldById(career.domain)?.name || career.domain;

  return `
    <article class="card">
      <div class="card-top">
        <span class="badge badge-neutral">${escapeHtml(fieldName)}</span>
        ${extraMatch ? `<span class="match-pill">${extraMatch}% Match</span>` : `<span class="badge badge-teal">${escapeHtml(career.employmentTypes[0] || '')}</span>`}
      </div>
      <h3 class="card-title">${escapeHtml(career.title)}</h3>
      <p class="card-desc">${escapeHtml(career.description)}</p>
      <div class="meta-row">
        <span class="meta-chip">${escapeHtml(career.specialisations.length)} specialisations</span>
        <span class="meta-chip">${escapeHtml(career.academicEligibility[0] || 'Open')}</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" data-open-career="${career.id}">Explore &amp; Pathways</button>
        <button class="btn btn-secondary btn-sm" data-action="compare" data-id="${career.id}">
          ${isCompared ? '✓ Comparing' : '+ Compare'}
        </button>
        <button class="btn btn-ghost btn-sm" data-action="shortlist" data-id="${career.id}">
          ${isSaved ? '★ Saved' : '☆ Save'}
        </button>
      </div>
    </article>
  `;
}

function renderHome() {
  const showcaseIds = [
    'youtube-creator',
    'video-editor',
    'standup-comedian',
    'financial-analyst',
    'ai-ml-engineer',
    'saas-founder',
  ];
  const showcase = showcaseIds.map((id) => getCareerById(id)).filter(Boolean);

  return `
    <div class="container">
      <section class="hero">
        <div>
          <span class="hero-eyebrow">The Career Universe</span>
          <h1 class="serif-display">Traditional, Modern, Creator &amp; Independent Careers—All Connected.</h1>
          <p class="hero-subtitle">
            Explore ${FIELDS_TAXONOMY.length} interconnected fields across ${ACADEMIC_STREAMS.length} academic &amp; skill-based entry streams. Every career includes ranked 5-tier Education &amp; Pathways, multiple entry routes, and specialisations.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" data-nav="universe">Explore Career Universe</button>
            <button class="btn btn-secondary" data-nav="assessment">Take Discovery Quiz</button>
            <button class="btn btn-ghost" data-nav="search">Search Careers →</button>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-card">
            <div class="stat-value">${ACADEMIC_STREAMS.length}</div>
            <div class="stat-label">Entry Streams (Humanities, Commerce, Science, Interdisciplinary, Vocational)</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${FIELDS_TAXONOMY.length}</div>
            <div class="stat-label">Fields &amp; Industries from Medicine to Content Creation &amp; Comedy</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${ALL_CAREERS.length}</div>
            <div class="stat-label">Relational Career Records with Zero Duplicates</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">5-Tier</div>
            <div class="stat-label">Ranked Education &amp; Non-Degree Pathways on Every Career</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Start From Any Entry Point</h2>
            <p class="section-sub">Streams are starting points—never permanent boundaries.</p>
          </div>
        </div>
        <div class="grid-3">
          ${ACADEMIC_STREAMS.map(
            (st) => `
            <div class="card stream-card" data-nav="universe" data-universe-stream="${escapeHtml(st.name)}">
              <span class="badge badge-indigo">${escapeHtml(st.name)}</span>
              <p class="card-desc">${escapeHtml(st.description)}</p>
              <strong>Explore Pathways →</strong>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Traditional &amp; Unconventional Spotlight</h2>
            <p class="section-sub">See how creator, comedy, finance, AI, and entrepreneurial profiles sit side-by-side.</p>
          </div>
          <button class="btn btn-secondary btn-sm" data-nav="universe">Browse All ${FIELDS_TAXONOMY.length} Fields</button>
        </div>
        <div class="grid-3">
          ${showcase.map((c) => renderCareerCard(c)).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderAssessment() {
  if (state.assessmentResult && state.quizIndex >= QUESTIONS.length) {
    const { userStream, topTraits, rankedCareers } = state.assessmentResult;
    const topMatches = rankedCareers.slice(0, 6);

    return `
      <div class="container">
        <div class="section-header">
          <div>
            <span class="micro-label">YOUR PERSONALISED RESULTS</span>
            <h1 class="section-title serif-display">Careers Matched to You</h1>
            <p class="section-sub">
              ${userStream ? `Academic entry: <strong>${escapeHtml(userStream)}</strong> · ` : ''}Specific careers from the Careerport archive.
            </p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="retake-quiz-btn">Retake Quiz</button>
            <button class="btn btn-primary btn-sm" id="compare-top-btn">Compare Top 3</button>
          </div>
        </div>

        <div class="card" style="margin-bottom:28px;">
          <h3 class="card-title">What Stands Out About You</h3>
          <div class="trait-list">
            ${topTraits
              .slice(0, 4)
              .map(
                (t) => `
              <div>
                <div class="trait-item-head">
                  <span>${escapeHtml(t.label)}</span>
                  <span>${t.score}%</span>
                </div>
                <div class="trait-bar-bg">
                  <div class="trait-bar-fill" style="width:${t.score}%"></div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="capsule-grid">
          ${topMatches
            .map(
              (c) => `
            <div style="display:flex; flex-direction:column; gap:6px;">
              <div style="display:flex; justify-content:space-between; align-items:center; padding:0 4px;">
                <span class="match-pill">${c.matchPercent}% Match</span>
                <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(c.matchReasons[0] || '')}</span>
              </div>
              ${renderCompactCapsule(c, state, escapeHtml)}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  const currentQ = QUESTIONS[state.quizIndex] || QUESTIONS[0];
  const progress = Math.round(((state.quizIndex + 1) / QUESTIONS.length) * 100);
  const rawSel = state.answers[currentQ.id];
  const selectedList = Array.isArray(rawSel) ? rawSel : rawSel !== undefined && rawSel !== null ? [rawSel] : [];
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  return `
    <div class="container">
      <div class="quiz-friendly-shell">
        <div class="quiz-top-meta">
          <span class="quiz-stage-pill">${escapeHtml(currentQ.stage)}</span>
          <span class="quiz-step-count">${state.quizIndex + 1} / ${QUESTIONS.length}</span>
        </div>

        <div class="progress-track" style="margin:14px 0 28px;">
          <div class="progress-fill" style="width:${progress}%"></div>
        </div>

        <h1 class="serif-display quiz-question-title">${escapeHtml(currentQ.prompt)}</h1>
        <p class="quiz-hint">${escapeHtml(currentQ.hint)}</p>

        <div class="quiz-friendly-options">
          ${currentQ.options
            .map((opt, idx) => {
              const isSelected = selectedList.includes(idx);
              return `
              <button
                class="quiz-pill-card ${isSelected ? 'selected' : ''}"
                data-quiz-option="${idx}"
                aria-pressed="${isSelected}"
              >
                <span class="quiz-letter">${letters[idx] || idx + 1}</span>
                <span class="quiz-opt-text">${escapeHtml(opt.label)}</span>
                <span class="quiz-check">${isSelected ? '✓' : ''}</span>
              </button>
            `;
            })
            .join('')}
        </div>

        <div class="quiz-nav">
          <button class="btn btn-secondary" id="quiz-prev-btn" ${state.quizIndex === 0 ? 'disabled' : ''}>← Back</button>
          <div style="display:flex; gap:10px; align-items:center;">
            <button class="btn btn-ghost" id="quiz-skip-btn">Skip</button>
            <button class="btn btn-primary" id="quiz-next-btn" ${selectedList.length === 0 ? 'disabled' : ''}>
              ${state.quizIndex === QUESTIONS.length - 1 ? 'See My Careers →' : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCompare() {
  const selected = state.compareIds.map((id) => getCareerById(id)).filter(Boolean);
  const availableToAdd = ALL_CAREERS.filter((c) => !state.compareIds.includes(c.id));

  return `
    <div class="container">
      <div class="section-header">
        <div>
          <h1 class="section-title serif-display">Compare Careers</h1>
          <p class="section-sub">Compare traditional, creator, and independent careers side-by-side.</p>
        </div>
        ${
          selected.length < 4 && availableToAdd.length > 0
            ? `<select id="add-compare-select" class="search-input" style="max-width:300px;">
                 <option value="">+ Add a career to compare...</option>
                 ${availableToAdd.map((c) => `<option value="${c.id}">${escapeHtml(c.title)}</option>`).join('')}
               </select>`
            : ''
        }
      </div>

      ${
        selected.length === 0
          ? `<div class="empty-box"><h3>No careers selected</h3><button class="btn btn-primary" data-nav="universe">Explore Universe</button></div>`
          : `<div class="compare-wrap">
               <table class="compare-table">
                 <thead>
                   <tr>
                     <th class="compare-label">Attribute</th>
                     ${selected
                       .map((c) => {
                         const { primary } = getThemeForCareer(c);
                         return `
                       <th style="border-top: 4px solid ${primary.accent};">
                         <div style="display:flex; justify-content:space-between; gap:8px;">
                           <div>
                             <span class="badge" style="${primary.badgeStyle} margin-bottom:6px;">${escapeHtml(primary.label)}</span>
                             <div><button class="tree-career-link" data-open-career="${c.id}">${escapeHtml(c.title)}</button></div>
                           </div>
                           <button class="btn btn-ghost btn-sm" data-action="compare" data-id="${c.id}">✕</button>
                         </div>
                       </th>
                     `;
                       })
                       .join('')}
                   </tr>
                 </thead>
                 <tbody>
                   <tr>
                     <td class="compare-label">Entry Streams</td>
                     ${selected.map((c) => `<td>${escapeHtml(c.academicEligibility.join(', '))}</td>`).join('')}
                   </tr>
                   <tr>
                     <td class="compare-label">Legally Required?</td>
                     ${selected.map((c) => `<td>${escapeHtml(c.educationAndPathways.legallyRequired)}</td>`).join('')}
                   </tr>
                   <tr>
                     <td class="compare-label">Top Degree</td>
                     ${selected.map((c) => `<td>${escapeHtml(c.educationAndPathways.mostRelevantDegrees[0]?.name || '')}</td>`).join('')}
                   </tr>
                   <tr>
                     <td class="compare-label">Non-Degree Route</td>
                     ${selected.map((c) => `<td>${escapeHtml(c.educationAndPathways.nonDegreePathways[0]?.name || '')}</td>`).join('')}
                   </tr>
                   <tr>
                     <td class="compare-label">Skills &amp; Tools</td>
                     ${selected
                       .map(
                         (c) => `<td><div class="chip-list">${[...c.skills.slice(0, 2), ...c.tools.slice(0, 2)]
                           .map((x) => `<span class="chip">${escapeHtml(x)}</span>`)
                           .join('')}</div></td>`
                       )
                       .join('')}
                   </tr>
                 </tbody>
               </table>
             </div>`
      }
    </div>
  `;
}

function renderRoadmap() {
  const saved = state.shortlistIds.map((id) => getCareerById(id)).filter(Boolean);

  return `
    <div class="container">
      <div class="section-header">
        <div>
          <span class="micro-label">MY PROFILE · PERSONAL ARCHIVE</span>
          <h1 class="section-title serif-display">Saved Career Storage</h1>
          <p class="section-sub">Your saved careers and preparation checklists.</p>
        </div>
        <button class="btn btn-secondary btn-sm" data-nav="universe">+ Explore Archive</button>
      </div>

      ${
        saved.length === 0
          ? `<div class="empty-box"><h3>No saved careers yet</h3><button class="btn btn-primary" data-nav="universe">Explore Careers</button></div>`
          : `<div class="storage-grid">
               ${saved
                 .map((c) => {
                   const steps = [
                     `Education: ${c.educationAndPathways.mostRelevantDegrees[0]?.name || 'Portfolio'}`,
                     `Skill: ${c.skills[0] || 'Fundamentals'}`,
                     `Tool: ${c.tools[0] || 'Industry Standard'}`,
                   ];
                   const { primary } = getThemeForCareer(c);
                   return `
                   <article class="storage-capsule">
                     <span class="storage-tab" style="background:${primary.bg}; color:${primary.ink}; border:1.5px solid #18181b; border-bottom:none;">
                       ${escapeHtml(getFieldById(c.domain)?.name || c.domain)}
                     </span>
                     <div class="storage-body" style="border-top: 4px solid ${primary.accent};">
                       <div class="card-top">
                         <h3 class="storage-title">${escapeHtml(c.title)}</h3>
                         <button class="btn btn-ghost btn-sm" data-action="shortlist" data-id="${c.id}">✕</button>
                       </div>
                       <ul class="checklist" style="margin:12px 0;">
                         ${steps
                           .map((step, idx) => {
                             const stepKey = `${c.id}::${idx}`;
                             const checked = Boolean(state.completedSteps[stepKey]);
                             return `
                             <li class="checklist-item ${checked ? 'done' : ''}">
                               <input type="checkbox" data-step-key="${stepKey}" ${checked ? 'checked' : ''} />
                               <span>${escapeHtml(step)}</span>
                             </li>
                           `;
                           })
                           .join('')}
                       </ul>
                       <button class="capsule-explore-btn" data-open-career="${c.id}">Open Career Profile →</button>
                     </div>
                   </article>
                 `;
                 })
                 .join('')}
             </div>`
      }
    </div>
  `;
}

function render() {
  updateNavBadges();
  const root = document.getElementById('app-root');
  root.style.paddingTop = state.view === 'home' ? '0' : '';
  root.style.paddingBottom = state.view === 'home' ? '0' : '';

  switch (state.view) {
    case 'career': {
      const career = getCareerById(state.activeCareerId);
      root.innerHTML = career ? renderCareerPage(career, state, escapeHtml) : renderUniverseExplorer(state, renderCareerCard, escapeHtml);
      break;
    }
    case 'universe':
      root.innerHTML = renderUniverseExplorer(state, renderCareerCard, escapeHtml);
      break;
    case 'search':
      root.innerHTML = renderSearchView(state, (c) => renderCompactCapsule(c, state, escapeHtml), escapeHtml);
      break;
    case 'assessment':
      root.innerHTML = renderAssessment();
      break;
    case 'compare':
      root.innerHTML = renderCompare();
      break;
    case 'roadmap':
      root.innerHTML = renderRoadmap();
      break;
    case 'research':
      root.innerHTML = renderResearchView(escapeHtml);
      break;
    case 'tools':
      root.innerHTML = renderToolsView(state, escapeHtml);
      break;
    case 'category':
      root.innerHTML = renderCategoryView(state, escapeHtml);
      break;
    default:
      root.innerHTML = renderHomeView();
  }
}

document.addEventListener('click', (e) => {
  const catBtn = e.target.closest('[data-open-category]');
  if (catBtn) {
    state.activeCategorySlug = catBtn.dataset.openCategory;
    state.categoryFieldFilter = 'All';
    state.categoryComboFilter = 'All';
    state.categorySearch = '';
    state.categoryLimit = 36;
    navigate('category');
    return;
  }

  const catFieldBtn = e.target.closest('[data-cat-field]');
  if (catFieldBtn) {
    state.categoryFieldFilter = catFieldBtn.dataset.catField;
    state.categoryLimit = 36;
    render();
    return;
  }

  const catComboBtn = e.target.closest('[data-cat-combo]');
  if (catComboBtn) {
    state.categoryComboFilter = catComboBtn.dataset.catCombo;
    state.categoryLimit = 36;
    render();
    return;
  }

  if (e.target.id === 'category-load-more') {
    state.categoryLimit = (state.categoryLimit || 36) + 36;
    render();
    return;
  }

  const toolBtn = e.target.closest('[data-open-tool]');
  if (toolBtn) {
    state.activeTool = toolBtn.dataset.openTool;
    navigate('tools');
    return;
  }

  const degBtn = e.target.closest('[data-tool-degree]');
  if (degBtn) {
    state.toolDegreeId = degBtn.dataset.toolDegree;
    render();
    return;
  }

  const skillBtn = e.target.closest('[data-tool-skill]');
  if (skillBtn) {
    state.toolSkillId = skillBtn.dataset.toolSkill;
    render();
    return;
  }

  if (e.target.id === 'universe-load-more') {
    state.universeLimit = (state.universeLimit || 36) + 36;
    render();
    return;
  }

  if (e.target.id === 'search-load-more') {
    state.searchLimit = (state.searchLimit || 36) + 36;
    render();
    return;
  }

  const careerBtn = e.target.closest('[data-open-career]');
  if (careerBtn) {
    openCareerPage(careerBtn.dataset.openCareer);
    return;
  }

  const folderBtn = e.target.closest('[data-open-folder]');
  if (folderBtn) {
    state.activeFolderId = folderBtn.dataset.openFolder;
    state.universeStream = 'All';
    state.universeSearch = '';
    navigate('universe');
    return;
  }

  const tabBtn = e.target.closest('[data-career-tab]');
  if (tabBtn) {
    state.careerTab = tabBtn.dataset.careerTab;
    render();
    return;
  }

  const fieldBtn = e.target.closest('[data-open-field]');
  if (fieldBtn) {
    const fId = fieldBtn.dataset.openField;
    state.universeStream = 'All';
    state.universeSearch = '';
    state.activeFolderId = fId;
    navigate('universe', { universeField: fId });
    return;
  }

  const interestBtn = e.target.closest('[data-interest]');
  if (interestBtn) {
    state.searchQuery = interestBtn.dataset.interest;
    state.searchFilters = { ...DEFAULT_FILTERS };
    navigate('search');
    return;
  }

  const navTarget = e.target.closest('[data-nav]');
  if (navTarget) {
    e.preventDefault();
    navigate(navTarget.dataset.nav, {
      universeStream: navTarget.dataset.universeStream,
      universeField: navTarget.dataset.universeField,
    });
    return;
  }

  const streamPill = e.target.closest('[data-universe-stream]');
  if (streamPill) {
    state.universeStream = streamPill.dataset.universeStream;
    if (state.universeStream === 'All') state.activeFolderId = null;
    render();
    return;
  }

  if (e.target.id === 'universe-clear-all') {
    state.activeFolderId = null;
    state.universeStream = 'All';
    state.universeSearch = '';
    render();
    return;
  }

  if (e.target.id === 'reset-search-filters') {
    state.searchQuery = '';
    state.searchFilters = { ...DEFAULT_FILTERS };
    render();
    return;
  }

  const cardAction = e.target.closest('[data-action]');
  if (cardAction) {
    const { action, id } = cardAction.dataset;
    if (action === 'compare') toggleCompare(id);
    if (action === 'shortlist') toggleShortlist(id);
    return;
  }

  const quizOpt = e.target.closest('[data-quiz-option]');
  if (quizOpt) {
    const q = QUESTIONS[state.quizIndex];
    const idx = Number(quizOpt.dataset.quizOption);
    if (q.multiSelect) {
      const current = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
      const pos = current.indexOf(idx);
      if (pos >= 0) current.splice(pos, 1);
      else current.push(idx);
      state.answers[q.id] = current;
    } else {
      state.answers[q.id] = [idx];
    }
    saveState();
    render();
    return;
  }

  if (e.target.id === 'quiz-prev-btn' && state.quizIndex > 0) {
    state.quizIndex -= 1;
    render();
    return;
  }

  if (e.target.id === 'quiz-skip-btn') {
    const q = QUESTIONS[state.quizIndex];
    state.answers[q.id] = [];
    if (state.quizIndex < QUESTIONS.length - 1) {
      state.quizIndex += 1;
    } else {
      state.quizIndex = QUESTIONS.length;
      state.assessmentResult = evaluateAssessment(state.answers, ALL_CAREERS);
    }
    saveState();
    render();
    return;
  }

  if (e.target.id === 'quiz-next-btn') {
    if (state.quizIndex < QUESTIONS.length - 1) {
      state.quizIndex += 1;
    } else {
      state.quizIndex = QUESTIONS.length;
      state.assessmentResult = evaluateAssessment(state.answers, ALL_CAREERS);
      saveState();
    }
    render();
    return;
  }

  if (e.target.id === 'retake-quiz-btn') {
    state.quizIndex = 0;
    state.answers = {};
    state.assessmentResult = null;
    saveState();
    render();
    return;
  }

  if (e.target.id === 'compare-top-btn' && state.assessmentResult) {
    state.compareIds = state.assessmentResult.rankedCareers.slice(0, 3).map((c) => c.id);
    saveState();
    navigate('compare');
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'engine-search-input') {
    state.searchQuery = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('engine-search-input');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  } else if (e.target.id === 'universe-search-input') {
    state.universeSearch = e.target.value;
    state.universeLimit = 36;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('universe-search-input');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  } else if (e.target.id === 'exam-search-input') {
    state.examSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('exam-search-input');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  } else if (e.target.id === 'category-search-input') {
    state.categorySearch = e.target.value;
    state.categoryLimit = 36;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('category-search-input');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'roadmap-stage-select') {
    state.roadmapStage = e.target.value;
    render();
    return;
  }
  if (e.target.id === 'roadmap-target-select') {
    state.roadmapTargetId = e.target.value;
    render();
    return;
  }
  if (e.target.id === 'elig-stream-select') {
    state.eligStream = e.target.value;
    render();
    return;
  }
  if (e.target.id === 'elig-combo-select') {
    state.eligCombo = e.target.value;
    render();
    return;
  }
  if (e.target.id === 'alt-target-select') {
    state.altTargetId = e.target.value;
    render();
    return;
  }
  if (e.target.id === 'universe-group-select') {
    state.universeGroup = e.target.value;
    render();
    return;
  }

  const filterKey = e.target.dataset.filterKey;
  if (filterKey) {
    state.searchFilters[filterKey] = e.target.value;
    render();
    return;
  }

  if (e.target.id === 'add-compare-select' && e.target.value) {
    toggleCompare(e.target.value);
    return;
  }

  const stepKey = e.target.dataset.stepKey;
  if (stepKey) {
    state.completedSteps[stepKey] = e.target.checked;
    saveState();
    render();
  }
});

window.addEventListener('hashchange', () => {
  applyHash();
  render();
});

loadState();
if (state.assessmentResult) {
  state.quizIndex = QUESTIONS.length;
}
applyHash();
render();
