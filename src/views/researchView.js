import { validateDatabaseIntegrity } from '../data/careerDatabase.js';
import { OFFICIAL_SOURCES, LAST_VERIFIED_DATE } from '../data/sources.js';

export function renderResearchView(escapeHtml) {
  const report = validateDatabaseIntegrity();
  const sourcesList = Object.values(OFFICIAL_SOURCES);

  return `
    <div class="container">
      <div class="section-header">
        <div>
          <span class="hero-eyebrow">Relational Architecture &amp; R&amp;D</span>
          <h1 class="section-title serif-display">Research &amp; Data Verification</h1>
          <p class="section-sub">
            Normalized career records with multi-field relational links. Last verified: <strong>${escapeHtml(
              LAST_VERIFIED_DATE
            )}</strong>.
          </p>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:28px;">
        <div class="stat-card">
          <div class="stat-value">${report.totalUniqueCareers}</div>
          <div class="stat-label">Unique Career Records (Zero Duplicates)</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${report.totalFields}</div>
          <div class="stat-label">Taxonomy Fields &amp; Industries</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${report.totalFieldLinks}</div>
          <div class="stat-label">Relational Field-to-Career Links</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${report.isHealthy ? 'PASS' : 'WARN'}</div>
          <div class="stat-label">${report.brokenLinks.length} broken links · ${report.duplicateIds.length} duplicates</div>
        </div>
      </div>

      <div class="career-detail-grid">
        <article class="card">
          <h3>Verification &amp; Classification Principles</h3>
          <ul class="compact-list">
            <li><strong>Relational Storage:</strong> Each career has one unique record and can appear across multiple fields (e.g. Video Editor in Content Creation, Film, and Freelancing) without duplication.</li>
            <li><strong>Legally Required vs. Useful:</strong> Clearly separates statutory degrees/licenses (NMC, BCI, ICAI, COA, DGCA) from portfolio-first and creative/independent paths.</li>
            <li><strong>No Fabricated Figures:</strong> Variable creator, freelance, and private-sector incomes are marked transparently instead of inventing averages.</li>
            <li><strong>Indian Context First:</strong> Prioritises Indian universities, CUET/NEET/JEE/CLAT/UCEED/NATA exams, NSDC Skill India, FTII, and NSD.</li>
          </ul>
        </article>

        <article class="card">
          <h3>Official Source Registry (${sourcesList.length} Authorities)</h3>
          <ul class="compact-list" style="max-height:280px; overflow-y:auto;">
            ${sourcesList
              .map(
                (src) =>
                  `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                    src.label
                  )}</a> — ${escapeHtml(src.authority)}</li>`
              )
              .join('')}
          </ul>
        </article>
      </div>
    </div>
  `;
}
