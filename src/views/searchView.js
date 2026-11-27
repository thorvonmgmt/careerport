import { searchCareers, getFilterOptions } from '../data/careerDatabase.js';

export function renderSearchView(state, renderCareerCard, escapeHtml) {
  const opts = getFilterOptions();
  const f = state.searchFilters;
  const results = searchCareers(state.searchQuery, f);

  return `
    <div class="container">
      <div class="section-header">
        <div>
          <h1 class="section-title serif-display">Career Universe Search</h1>
          <p class="section-sub">
            Search across career titles, specialisations, skills, tools, degrees, and industries.
          </p>
        </div>
        <button class="btn btn-secondary btn-sm" id="reset-search-filters">Reset All Filters</button>
      </div>

      <div class="search-panel">
        <input
          type="search"
          id="engine-search-input"
          class="search-input"
          style="width:100%; margin-bottom:14px;"
          placeholder="Search (e.g. Video Editor, Stand-up Comedy, DaVinci Resolve, Quantitative, SaaS, Esports, MBBS)..."
          value="${escapeHtml(state.searchQuery)}"
        />

        <div class="filter-grid">
          <label class="filter-field">
            <span>Academic Entry Stream</span>
            <select data-filter-key="stream">
              <option value="All">All Entry Streams</option>
              ${opts.streams.map((v) => `<option value="${escapeHtml(v)}" ${f.stream === v ? 'selected' : ''}>${escapeHtml(v)}</option>`).join('')}
            </select>
          </label>

          <label class="filter-field">
            <span>Science Combination</span>
            <select data-filter-key="scienceCombo">
              <option value="All">All Combinations</option>
              ${opts.scienceCombos.map((v) => `<option value="${escapeHtml(v)}" ${f.scienceCombo === v ? 'selected' : ''}>${escapeHtml(v)}</option>`).join('')}
            </select>
          </label>

          <label class="filter-field">
            <span>Field / Domain</span>
            <select data-filter-key="fieldId">
              <option value="All">All 35 Fields</option>
              ${opts.fields.map((fl) => `<option value="${escapeHtml(fl.id)}" ${f.fieldId === fl.id ? 'selected' : ''}>${escapeHtml(fl.name)}</option>`).join('')}
            </select>
          </label>

          <label class="filter-field">
            <span>Industry / Sector</span>
            <select data-filter-key="industry">
              <option value="All">All Industries</option>
              ${opts.industries.map((v) => `<option value="${escapeHtml(v)}" ${f.industry === v ? 'selected' : ''}>${escapeHtml(v)}</option>`).join('')}
            </select>
          </label>

          <label class="filter-field">
            <span>Employment Type</span>
            <select data-filter-key="employmentType">
              <option value="All">All Employment Types</option>
              ${opts.employmentTypes.map((v) => `<option value="${escapeHtml(v)}" ${f.employmentType === v ? 'selected' : ''}>${escapeHtml(v)}</option>`).join('')}
            </select>
          </label>
        </div>
      </div>

      <div style="margin:18px 0 14px; font-size:0.92rem; color:var(--text-muted); font-weight:600;">
        Showing <strong>${results.length}</strong> unique career record${results.length === 1 ? '' : 's'}
      </div>

      ${
        results.length === 0
          ? `<div class="empty-box">
               <h3>No matching careers found</h3>
               <p>Try resetting filters or broadening your search query.</p>
             </div>`
          : `<div class="capsule-grid">${results.slice(0, state.searchLimit || 36).map((c) => renderCareerCard(c)).join('')}</div>
             ${
               results.length > (state.searchLimit || 36)
                 ? `<div style="text-align:center; margin-top:24px;">
                      <button class="btn btn-secondary" id="search-load-more">
                        Load More (${results.length - (state.searchLimit || 36)} remaining)
                      </button>
                    </div>`
                 : ''
             }`
      }
    </div>
  `;
}
