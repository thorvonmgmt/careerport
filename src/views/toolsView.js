import {
  ALL_CAREERS,
  DEGREES_CATALOG,
  ENTRANCE_EXAMS_CATALOG,
  getCareerById,
  getCareersForDegree,
  getCareersForExam,
  getConnectedCareers,
} from '../data/careerDatabase.js';
import { renderCompactCapsule } from './universeExplorer.js';

const SKILL_BUCKETS = [
  { id: 'coding', label: 'Programming & Systems', keywords: ['software', 'python', 'javascript', 'react', 'go', 'rust', 'cloud', 'devops', 'security', 'code'] },
  { id: 'finance', label: 'Financial Modelling & Markets', keywords: ['financial', 'valuation', 'accounting', 'tax', 'audit', 'trading', 'quant', 'credit', 'equity'] },
  { id: 'video', label: 'Video Editing & Filmmaking', keywords: ['video', 'film', 'editing', 'colour', 'vfx', 'premiere', 'davinci', 'cinematograph'] },
  { id: 'writing', label: 'Writing, Journalism & Scripts', keywords: ['writing', 'script', 'journalist', 'editor', 'ghostwriter', 'newsletter', 'copywriter'] },
  { id: 'design', label: 'Design, UX & Architecture', keywords: ['design', 'ux', 'ui', 'figma', 'architect', 'interior', 'fashion', 'illustrator'] },
  { id: 'medical', label: 'Clinical, Bio & Lab Science', keywords: ['medical', 'clinical', 'biology', 'genetics', 'pharma', 'surgeon', 'nurse', 'vet'] },
  { id: 'math', label: 'Mathematics, Data & AI', keywords: ['math', 'statistics', 'data', 'machine learning', 'ai', 'actuary', 'econometric'] },
  { id: 'strategy', label: 'Strategy, Product & Business', keywords: ['strategy', 'product', 'management', 'consultant', 'founder', 'marketing', 'brand'] },
  { id: 'perform', label: 'Comedy, Music & Performing', keywords: ['comedy', 'music', 'dj', 'sound', 'actor', 'theatre', 'voice', 'dubbing'] },
  { id: 'trades', label: 'Hardware, Aviation & Trades', keywords: ['engineer', 'hardware', 'vlsi', 'pilot', 'electrician', 'cnc', 'robotics', 'drone'] },
];

export function renderToolsNav(activeTool) {
  const tools = [
    { id: 'degrees', label: 'Degree Explorer' },
    { id: 'roadmap-builder', label: 'Roadmap Builder' },
    { id: 'eligibility', label: 'Eligibility Checker' },
    { id: 'skills', label: 'Skills Explorer' },
    { id: 'alternatives', label: 'Career Alternatives' },
    { id: 'exams', label: 'Entrance Exams' },
  ];

  return `
    <div class="tools-strip">
      <button class="tool-pill" data-nav="universe">← Archive</button>
      ${tools
        .map(
          (t) => `
        <button class="tool-pill ${activeTool === t.id ? 'active' : ''}" data-open-tool="${t.id}">
          ${t.label}
        </button>
      `
        )
        .join('')}
      <button class="tool-pill" data-nav="compare">Compare</button>
      <button class="tool-pill" data-nav="roadmap">Saved</button>
    </div>
  `;
}

export function renderToolsView(state, escapeHtml) {
  const tool = state.activeTool || 'degrees';

  return `
    <div class="container">
      ${renderToolsNav(tool)}

      ${
        tool === 'degrees'
          ? renderDegreeExplorer(state, escapeHtml)
          : tool === 'roadmap-builder'
          ? renderRoadmapBuilder(state, escapeHtml)
          : tool === 'eligibility'
          ? renderEligibilityChecker(state, escapeHtml)
          : tool === 'skills'
          ? renderSkillsExplorer(state, escapeHtml)
          : tool === 'alternatives'
          ? renderAlternativesTool(state, escapeHtml)
          : renderExamsExplorer(state, escapeHtml)
      }
    </div>
  `;
}

function renderDegreeExplorer(state, escapeHtml) {
  const selectedId = state.toolDegreeId || DEGREES_CATALOG[0].id;
  const deg = DEGREES_CATALOG.find((d) => d.id === selectedId) || DEGREES_CATALOG[0];
  const careers = getCareersForDegree(deg).slice(0, 12);

  return `
    <div class="section-header">
      <div>
        <span class="micro-label">CAREER TOOLS · DEGREE EXPLORER</span>
        <h1 class="section-title serif-display">Explore by Degree</h1>
      </div>
    </div>

    <div class="filter-pills" style="margin-bottom:24px;">
      ${DEGREES_CATALOG.map(
        (d) => `
        <button class="pill-btn ${d.id === deg.id ? 'active' : ''}" data-tool-degree="${d.id}">
          ${escapeHtml(d.name.split('(')[0].trim())}
        </button>
      `
      ).join('')}
    </div>

    <div class="career-detail-grid" style="margin-bottom:28px;">
      <article class="card">
        <h3>${escapeHtml(deg.name)}</h3>
        <p class="card-desc" style="color:var(--text);">${escapeHtml(deg.whatItInvolves)}</p>
        <div class="elig-label" style="margin-top:8px;">Duration &amp; Eligibility</div>
        <p class="card-desc"><strong>${escapeHtml(deg.duration)}</strong> · ${escapeHtml(deg.eligibility)}</p>
      </article>
      <article class="card">
        <h3>Subjects, Exams &amp; Colleges</h3>
        <div class="elig-label">Relevant Subjects</div>
        <div class="chip-list">${deg.subjects.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}</div>
        <div class="elig-label" style="margin-top:10px;">Entrance Examinations</div>
        <div class="chip-list">${deg.entranceExams.map((e) => `<span class="chip">${escapeHtml(e)}</span>`).join('')}</div>
        <div class="elig-label" style="margin-top:10px;">Notable Institutions</div>
        <div class="chip-list">${deg.colleges.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join('')}</div>
      </article>
      <article class="card">
        <h3>Alternative Degrees</h3>
        <ul class="compact-list">
          ${deg.alternativeDegrees.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
        </ul>
      </article>
    </div>

    <h2 class="archive-h2" style="margin-bottom:16px;">Careers Accessible Through This Degree (${getCareersForDegree(deg).length})</h2>
    <div class="capsule-grid">
      ${careers.map((c) => renderCompactCapsule(c, state, escapeHtml)).join('')}
    </div>
  `;
}

function renderRoadmapBuilder(state, escapeHtml) {
  const stage = state.roadmapStage || 'Class 11–12';
  const targetId = state.roadmapTargetId || 'ai-ml-engineer';
  const target = getCareerById(targetId) || ALL_CAREERS[0];
  const edu = target.educationAndPathways;

  const stages = ['Class 10', 'Class 11–12', 'Undergraduate', 'Graduate / Switching'];
  const popularTargets = ALL_CAREERS.slice(0, 80);

  return `
    <div class="section-header">
      <div>
        <span class="micro-label">CAREER TOOLS · ROADMAP BUILDER</span>
        <h1 class="section-title serif-display">Step-by-Step Career Roadmap</h1>
      </div>
    </div>

    <div class="toolbar">
      <label class="filter-field" style="flex:1; min-width:200px;">
        <span>Your Current Academic Stage</span>
        <select id="roadmap-stage-select">
          ${stages.map((s) => `<option value="${s}" ${stage === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </label>
      <label class="filter-field" style="flex:2; min-width:260px;">
        <span>Target Career</span>
        <select id="roadmap-target-select">
          ${popularTargets.map((c) => `<option value="${c.id}" ${c.id === target.id ? 'selected' : ''}>${escapeHtml(c.title)}</option>`).join('')}
        </select>
      </label>
    </div>

    <div class="career-detail-grid">
      <article class="card">
        <span class="badge badge-indigo">Step 1 · Qualifications &amp; Subjects (${escapeHtml(stage)})</span>
        <ul class="compact-list" style="margin-top:8px;">
          ${target.requiredSubjects.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          <li>Eligible Entry Streams: ${escapeHtml(target.academicEligibility.join(', '))}</li>
        </ul>
      </article>
      <article class="card">
        <span class="badge badge-teal">Step 2 · Degrees &amp; Entrance Exams</span>
        <ul class="compact-list" style="margin-top:8px;">
          ${edu.mostRelevantDegrees.map((d) => `<li><strong>${escapeHtml(d.name)}</strong> — ${escapeHtml(d.whyUseful)}</li>`).join('')}
          <li><strong>Exams:</strong> ${escapeHtml((target.entranceExams || ['Portfolio / Merit']).join(', '))}</li>
        </ul>
      </article>
      <article class="card">
        <span class="badge badge-amber">Step 3 · Skills, Internships &amp; Certifications</span>
        <ul class="compact-list" style="margin-top:8px;">
          <li><strong>Skills:</strong> ${escapeHtml(target.skills.join(', '))}</li>
          <li><strong>Tools:</strong> ${escapeHtml(target.tools.join(', '))}</li>
          <li><strong>Certification:</strong> ${escapeHtml(edu.optionalCertifications[0]?.name || 'Domain Portfolio')}</li>
          <li><strong>Internships:</strong> Build 2–3 applied projects or apprenticeships in ${escapeHtml(target.subdomain)}.</li>
        </ul>
      </article>
      <article class="card">
        <span class="badge badge-emerald">Step 4 · Alternative Routes</span>
        <ul class="compact-list" style="margin-top:8px;">
          ${target.alternativeEntryPathways.map((r) => `<li><strong>${escapeHtml(r.routeTitle)}:</strong> ${escapeHtml(r.path)}</li>`).join('')}
        </ul>
        <button class="capsule-explore-btn" data-open-career="${target.id}">Open Full Career Profile →</button>
      </article>
    </div>
  `;
}

function renderEligibilityChecker(state, escapeHtml) {
  const stream = state.eligStream || 'Science';
  const combo = state.eligCombo || 'PCM';

  const eligible = ALL_CAREERS.filter((c) => {
    if (!c.academicEligibility.includes(stream)) return false;
    if (stream === 'Science' && combo !== 'PCMB') {
      return c.scienceCombo === 'Not required' || c.scienceCombo.includes(combo);
    }
    return true;
  });

  return `
    <div class="section-header">
      <div>
        <span class="micro-label">CAREER TOOLS · STREAM ELIGIBILITY CHECKER</span>
        <h1 class="section-title serif-display">Check Eligible Careers &amp; Courses</h1>
      </div>
    </div>

    <div class="toolbar">
      <label class="filter-field" style="flex:1; min-width:200px;">
        <span>Your Stream</span>
        <select id="elig-stream-select">
          ${['Humanities / Arts', 'Commerce', 'Science', 'Vocational and Skill-Based'].map(
            (s) => `<option value="${s}" ${stream === s ? 'selected' : ''}>${s}</option>`
          ).join('')}
        </select>
      </label>
      ${
        stream === 'Science'
          ? `<label class="filter-field" style="flex:1; min-width:200px;">
               <span>Science Subject Combination</span>
               <select id="elig-combo-select">
                 ${['PCM', 'PCB', 'PCMB'].map((cb) => `<option value="${cb}" ${combo === cb ? 'selected' : ''}>${cb}</option>`).join('')}
               </select>
             </label>`
          : ''
      }
    </div>

    <p class="section-sub" style="margin-bottom:16px;">
      Showing <strong>${eligible.length}</strong> eligible careers for <strong>${escapeHtml(stream)}${stream === 'Science' ? ` (${combo})` : ''}</strong> (displaying top 24).
    </p>
    <div class="capsule-grid">
      ${eligible.slice(0, 24).map((c) => renderCompactCapsule(c, state, escapeHtml)).join('')}
    </div>
  `;
}

function renderSkillsExplorer(state, escapeHtml) {
  const activeSkillId = state.toolSkillId || SKILL_BUCKETS[0].id;
  const bucket = SKILL_BUCKETS.find((b) => b.id === activeSkillId) || SKILL_BUCKETS[0];

  const matched = ALL_CAREERS.filter((c) => {
    const text = `${c.title} ${c.subdomain} ${c.skills.join(' ')} ${c.tools.join(' ')}`.toLowerCase();
    return bucket.keywords.some((kw) => text.includes(kw));
  });

  return `
    <div class="section-header">
      <div>
        <span class="micro-label">CAREER TOOLS · SKILLS-TO-CAREERS EXPLORER</span>
        <h1 class="section-title serif-display">Explore by Skills You Enjoy</h1>
      </div>
    </div>

    <div class="filter-pills" style="margin-bottom:24px;">
      ${SKILL_BUCKETS.map(
        (b) => `
        <button class="pill-btn ${b.id === bucket.id ? 'active' : ''}" data-tool-skill="${b.id}">
          ${escapeHtml(b.label)}
        </button>
      `
      ).join('')}
    </div>

    <p class="section-sub" style="margin-bottom:16px;">
      <strong>${matched.length}</strong> careers use <strong>${escapeHtml(bucket.label)}</strong> (showing top 24).
    </p>
    <div class="capsule-grid">
      ${matched.slice(0, 24).map((c) => renderCompactCapsule(c, state, escapeHtml)).join('')}
    </div>
  `;
}

function renderAlternativesTool(state, escapeHtml) {
  const targetId = state.altTargetId || 'medical-doctor';
  const target = getCareerById(targetId) || ALL_CAREERS[0];
  const connected = getConnectedCareers(target.id);
  const pool = [...connected.direct, ...connected.bySkill.map((x) => x.career), ...connected.byIndustry.map((x) => x.career)];

  // Deduplicate pool
  const seen = new Set([target.id]);
  const alternatives = [];
  for (const c of pool) {
    if (!seen.has(c.id)) {
      seen.add(c.id);
      alternatives.push(c);
    }
  }

  return `
    <div class="section-header">
      <div>
        <span class="micro-label">CAREER TOOLS · CAREER ALTERNATIVES</span>
        <h1 class="section-title serif-display">Discover Alternative &amp; Adjacent Careers</h1>
      </div>
    </div>

    <div class="toolbar">
      <label class="filter-field" style="flex:1; min-width:260px;">
        <span>Selected Profession</span>
        <select id="alt-target-select">
          ${ALL_CAREERS.slice(0, 80).map((c) => `<option value="${c.id}" ${c.id === target.id ? 'selected' : ''}>${escapeHtml(c.title)}</option>`).join('')}
        </select>
      </label>
    </div>

    <p class="section-sub" style="margin-bottom:16px;">
      Adjacent and alternative paths connected to <strong>${escapeHtml(target.title)}</strong>:
    </p>
    <div class="capsule-grid">
      ${alternatives.slice(0, 18).map((c) => renderCompactCapsule(c, state, escapeHtml)).join('')}
    </div>
  `;
}

function renderExamsExplorer(state, escapeHtml) {
  const q = (state.examSearch || '').trim().toLowerCase();
  const filtered = ENTRANCE_EXAMS_CATALOG.filter((ex) => {
    if (!q) return true;
    return [ex.name, ex.stream, ex.eligibility, ...ex.courses].join(' ').toLowerCase().includes(q);
  });

  return `
    <div class="section-header">
      <div>
        <span class="micro-label">CAREER TOOLS · ENTRANCE EXAM EXPLORER</span>
        <h1 class="section-title serif-display">Indian Entrance Examinations</h1>
      </div>
    </div>

    <div class="toolbar">
      <input
        type="search"
        id="exam-search-input"
        class="search-input"
        placeholder="Search exam, stream, or degree (e.g. NEET, CLAT, UCEED, JEE, CA, Design)..."
        value="${escapeHtml(state.examSearch || '')}"
      />
    </div>

    <div class="grid-3">
      ${filtered
        .map((ex) => {
          const count = getCareersForExam(ex).length;
          return `
          <article class="card">
            <div class="card-top">
              <span class="badge badge-neutral">${escapeHtml(ex.stream)}</span>
              <span class="badge badge-teal">${count} careers</span>
            </div>
            <h3 class="card-title">${escapeHtml(ex.name)}</h3>
            <p class="card-desc" style="color:var(--text);"><strong>Eligibility:</strong> ${escapeHtml(ex.eligibility)}</p>
            <div class="chip-list">${ex.courses.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join('')}</div>
            <div class="card-actions">
              <a class="btn btn-secondary btn-sm" href="${escapeHtml(ex.url)}" target="_blank" rel="noopener noreferrer">Official Portal ↗</a>
            </div>
          </article>
        `;
        })
        .join('')}
    </div>
  `;
}
