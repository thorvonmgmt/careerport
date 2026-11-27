import { getFieldById, getConnectedCareers } from '../data/careerDatabase.js';
import { getThemeForCareer, getThemeForField } from '../data/colorTaxonomy.js';

export function renderCareerPage(career, state, escapeHtml) {
  const isCompared = state.compareIds.includes(career.id);
  const isSaved = state.shortlistIds.includes(career.id);
  const connected = getConnectedCareers(career.id);
  const edu = career.educationAndPathways;
  const activeTab = state.careerTab || 'overview';
  const { primary } = getThemeForCareer(career);

  const tabs = [
    { id: 'overview', label: 'Overview & Specialisations' },
    { id: 'education', label: 'Education & Pathways' },
    { id: 'skills', label: 'Skills, Tools & Outlook' },
    { id: 'connected', label: 'Connected Careers' },
  ];

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Career breadcrumb">
        <button class="crumb-btn" data-nav="universe">Explore Careers</button>
        <span class="crumb-sep">›</span>
        <button class="crumb-btn" data-open-folder="${escapeHtml(career.domain)}">
          ${escapeHtml(getFieldById(career.domain)?.name || career.domain)}
        </button>
        <span class="crumb-sep">›</span>
        <span class="crumb-current">${escapeHtml(career.title)}</span>
      </nav>

      <!-- Editorial Career Header Capsule -->
      <section class="career-hero" style="border-top: 5px solid ${primary.accent};">
        <div class="career-hero-main">
          <div class="card-top" style="justify-content:flex-start; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
            ${career.fields
              .map(
                (f) =>
                  `<span class="badge" style="${getThemeForField(f.fieldId).badgeStyle}">${escapeHtml(
                    getFieldById(f.fieldId)?.name || f.fieldId
                  )} · ${escapeHtml(f.subcategory)}</span>`
              )
              .join('')}
            <span class="badge badge-emerald">Verified: ${escapeHtml(career.lastVerified)}</span>
          </div>
          <h1 class="serif-display" style="font-size:clamp(1.9rem, 3.6vw, 2.7rem); margin-bottom:8px;">
            ${escapeHtml(career.title)}
          </h1>
          <p class="hero-subtitle" style="margin-bottom:16px;">${escapeHtml(career.description)}</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-sm" data-action="shortlist" data-id="${career.id}">
              ${isSaved ? '★ Saved in My Profile' : '☆ Save Career'}
            </button>
            <button class="btn btn-secondary btn-sm" data-action="compare" data-id="${career.id}">
              ${isCompared ? '✓ Added to Compare' : '+ Compare Career'}
            </button>
          </div>
        </div>

        <div class="salary-box">
          <div class="salary-item">
            <span class="salary-label">Eligible Entry Streams</span>
            <div class="chip-list" style="margin-top:4px;">
              ${career.academicEligibility.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}
            </div>
          </div>
          <div class="salary-item">
            <span class="salary-label">Employment Types</span>
            <span style="font-size:0.86rem; font-weight:600;">${escapeHtml(career.employmentTypes.join(' · '))}</span>
          </div>
          <div class="salary-item">
            <span class="salary-label">Legal Requirement</span>
            <span style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(edu.legallyRequired)}</span>
          </div>
        </div>
      </section>

      <!-- Tabbed Section Navigation -->
      <div class="career-tabs" role="tablist" aria-label="Career profile sections">
        ${tabs
          .map(
            (t) => `
          <button
            class="career-tab-btn ${activeTab === t.id ? 'active' : ''}"
            role="tab"
            aria-selected="${activeTab === t.id}"
            data-career-tab="${t.id}"
          >
            ${t.label}
          </button>
        `
          )
          .join('')}
      </div>

      <!-- Tab Content -->
      <div class="career-tab-panel">
        ${
          activeTab === 'overview'
            ? `
              <div class="career-detail-grid">
                <article class="card">
                  <h3>What the Professional Does</h3>
                  <p class="card-desc" style="color:var(--text);">${escapeHtml(career.description)}</p>
                  <div class="elig-label" style="margin-top:10px;">Common Job Titles</div>
                  <div class="chip-list">
                    ${career.jobTitles.map((jt) => `<span class="chip">${escapeHtml(jt)}</span>`).join('')}
                  </div>
                </article>

                <article class="card">
                  <h3>Specialisations</h3>
                  <div class="chip-list">
                    ${career.specialisations.map((sp) => `<span class="chip">${escapeHtml(sp)}</span>`).join('')}
                  </div>
                </article>

                <article class="card">
                  <h3>Typical Career Progression</h3>
                  <ol class="progression-list">
                    ${career.careerProgression.map((st) => `<li>${escapeHtml(st)}</li>`).join('')}
                  </ol>
                </article>
              </div>
            `
            : activeTab === 'education'
            ? `
              <div class="edu-tiers-grid">
                <article class="card">
                  <span class="badge badge-indigo">1. Most Relevant Degrees</span>
                  <ul class="edu-list">
                    ${edu.mostRelevantDegrees
                      .map((d) => `<li><strong>${escapeHtml(d.name)}</strong><br/><span>${escapeHtml(d.whyUseful)}</span></li>`)
                      .join('')}
                  </ul>
                </article>

                <article class="card">
                  <span class="badge badge-teal">2. Strong Alternative Degrees</span>
                  <ul class="edu-list">
                    ${edu.strongAlternativeDegrees
                      .map((d) => `<li><strong>${escapeHtml(d.name)}</strong><br/><span>${escapeHtml(d.whyUseful)}</span></li>`)
                      .join('')}
                  </ul>
                </article>

                <article class="card">
                  <span class="badge badge-purple">3. Specialised Postgraduate</span>
                  <ul class="edu-list">
                    ${edu.specialisedPostgrad
                      .map((d) => `<li><strong>${escapeHtml(d.name)}</strong><br/><span>${escapeHtml(d.whyUseful)}</span></li>`)
                      .join('')}
                  </ul>
                </article>

                <article class="card">
                  <span class="badge badge-amber">4. Optional Certifications</span>
                  <ul class="edu-list">
                    ${edu.optionalCertifications
                      .map((d) => `<li><strong>${escapeHtml(d.name)}</strong><br/><span>${escapeHtml(d.whyUseful)}</span></li>`)
                      .join('')}
                  </ul>
                </article>

                <article class="card">
                  <span class="badge badge-emerald">5. Non-Degree &amp; Portfolio</span>
                  <ul class="edu-list">
                    ${edu.nonDegreePathways
                      .map((d) => `<li><strong>${escapeHtml(d.name)}</strong><br/><span>${escapeHtml(d.whyUseful)}</span></li>`)
                      .join('')}
                  </ul>
                </article>
              </div>

              <h3 style="margin:28px 0 14px;">Multiple Entry Routes</h3>
              <div class="grid-3">
                ${career.alternativeEntryPathways
                  .map(
                    (rt) => `
                  <article class="card">
                    <span class="badge badge-neutral">${escapeHtml(rt.stream)}</span>
                    <h4 style="margin:0;">${escapeHtml(rt.routeTitle)}</h4>
                    <p class="card-desc" style="color:var(--text);"><strong>Path:</strong> ${escapeHtml(rt.path)}</p>
                    <div style="font-size:0.84rem; color:var(--text-muted);">
                      <div><strong>Advantages:</strong> ${escapeHtml(rt.advantages)}</div>
                      <div><strong>Eligibility:</strong> ${escapeHtml(rt.eligibility)}</div>
                      <div><strong>Additional Skills:</strong> ${escapeHtml(rt.additionalSkills)}</div>
                    </div>
                  </article>
                `
                  )
                  .join('')}
              </div>
            `
            : activeTab === 'skills'
            ? `
              <div class="career-detail-grid">
                <article class="card">
                  <h3>Skills &amp; Tools</h3>
                  <div class="elig-label">Core Skills</div>
                  <div class="chip-list">
                    ${career.skills.map((sk) => `<span class="chip">${escapeHtml(sk)}</span>`).join('')}
                  </div>
                  <div class="elig-label" style="margin-top:12px;">Tools &amp; Technologies</div>
                  <div class="chip-list">
                    ${career.tools.map((tl) => `<span class="chip">${escapeHtml(tl)}</span>`).join('')}
                  </div>
                </article>

                <article class="card">
                  <h3>Salary &amp; Employment Outlook</h3>
                  <p class="card-desc" style="color:var(--text);"><strong>India:</strong> ${escapeHtml(career.salaryInfo.india)}</p>
                  <p class="card-desc"><strong>International:</strong> ${escapeHtml(career.salaryInfo.international)}</p>
                  <p class="card-desc" style="font-size:0.82rem;">${escapeHtml(career.salaryInfo.note)}</p>
                  <div class="elig-label" style="margin-top:8px;">Industries</div>
                  <div class="chip-list">
                    ${career.industries.map((ind) => `<span class="chip">${escapeHtml(ind)}</span>`).join('')}
                  </div>
                </article>

                <article class="card">
                  <h3>Research Sources &amp; Verification</h3>
                  <p class="card-desc">Last verified: <strong>${escapeHtml(career.lastVerified)}</strong></p>
                  <ul class="compact-list">
                    ${career.sources
                      .map(
                        (src) =>
                          `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                            src.label
                          )}</a> (${escapeHtml(src.authority)})</li>`
                      )
                      .join('')}
                  </ul>
                </article>
              </div>
            `
            : `
              <div class="grid-3">
                ${connected.direct
                  .map(
                    (rel) => `
                  <div class="card stream-card" data-open-career="${rel.id}">
                    <span class="badge badge-teal">Direct Connection</span>
                    <h3 class="card-title">${escapeHtml(rel.title)}</h3>
                    <p class="card-desc">${escapeHtml(rel.description)}</p>
                    <strong>Explore Career →</strong>
                  </div>
                `
                  )
                  .join('')}
                ${connected.bySkill
                  .slice(0, 3)
                  .map(
                    (item) => `
                  <div class="card stream-card" data-open-career="${item.career.id}">
                    <span class="badge badge-indigo">Shared Skill: ${escapeHtml(item.shared[0])}</span>
                    <h3 class="card-title">${escapeHtml(item.career.title)}</h3>
                    <p class="card-desc">${escapeHtml(item.career.description)}</p>
                    <strong>Explore Career →</strong>
                  </div>
                `
                  )
                  .join('')}
                ${connected.byIndustry
                  .slice(0, 2)
                  .map(
                    (item) => `
                  <div class="card stream-card" data-open-career="${item.career.id}">
                    <span class="badge badge-amber">Shared Industry: ${escapeHtml(item.shared[0])}</span>
                    <h3 class="card-title">${escapeHtml(item.career.title)}</h3>
                    <p class="card-desc">${escapeHtml(item.career.description)}</p>
                    <strong>Explore Career →</strong>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
        }
      </div>
    </div>
  `;
}
