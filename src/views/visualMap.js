import {
  ACADEMIC_TREE,
  INTERDISCIPLINARY_PATHWAYS,
  ALL_CAREERS,
  getCareerById,
  getRelatedCareers,
} from '../data/careerDatabase.js';

// Compute deterministic non-overlapping tree layout coordinates
function buildTreeLayout(state) {
  const nodes = [];
  const edges = [];

  const COL_X = [40, 290, 560, 860];
  const NODE_W = 220;
  const NODE_H = 54;
  const V_GAP = 16;

  const searchQ = (state.mapSearch || '').trim().toLowerCase();
  const expandedStreams = state.mapExpandedStreams || {};
  const expandedBranches = state.mapExpandedBranches || {};

  // Auto-expand matching branches when searching on the map
  const matchedCareerIds = new Set();
  const autoExpandStreams = new Set();
  const autoExpandBranches = new Set();

  if (searchQ) {
    for (const c of ALL_CAREERS) {
      const text = [c.name, c.parentCategory, c.stream, ...c.specialisations, ...c.jobTitles].join(' ').toLowerCase();
      if (text.includes(searchQ)) {
        matchedCareerIds.add(c.id);
        autoExpandStreams.add(c.streamId);
        autoExpandBranches.add(c.parentBranchId);
      }
    }
  }

  let currentY = 40;
  const streamNodes = [];

  for (const stream of ACADEMIC_TREE) {
    const isStreamOpen = Boolean(expandedStreams[stream.id] || autoExpandStreams.has(stream.id));
    const streamStartY = currentY;
    const branchNodes = [];

    if (isStreamOpen) {
      for (const branch of stream.branches) {
        const isBranchOpen = Boolean(expandedBranches[branch.id] || autoExpandBranches.has(branch.id));
        const branchStartY = currentY;
        const careerNodes = [];

        if (isBranchOpen) {
          for (const rawCareer of branch.careers) {
            const career = getCareerById(rawCareer.id) || rawCareer;
            const cNode = {
              id: `career:${career.id}`,
              careerId: career.id,
              type: 'career',
              label: career.name,
              sublabel: `${career.subjectCombination} · ${career.degreeType}`,
              streamId: stream.id,
              x: COL_X[3],
              y: currentY,
              w: NODE_W + 20,
              h: NODE_H,
              highlighted: matchedCareerIds.has(career.id) || state.mapSelectedCareerId === career.id,
            };
            careerNodes.push(cNode);
            nodes.push(cNode);
            currentY += NODE_H + V_GAP;
          }
        }

        const branchY =
          careerNodes.length > 0
            ? (careerNodes[0].y + careerNodes[careerNodes.length - 1].y) / 2
            : branchStartY;

        if (careerNodes.length === 0) {
          currentY += NODE_H + V_GAP;
        }

        const bNode = {
          id: `branch:${branch.id}`,
          branchId: branch.id,
          type: 'branch',
          label: branch.name,
          sublabel: `${branch.careers.length} career${branch.careers.length > 1 ? 's' : ''}`,
          streamId: stream.id,
          expanded: isBranchOpen,
          x: COL_X[2],
          y: branchY,
          w: NODE_W + 25,
          h: NODE_H,
          highlighted: autoExpandBranches.has(branch.id),
        };
        branchNodes.push(bNode);
        nodes.push(bNode);

        for (const cNode of careerNodes) {
          edges.push({ from: bNode, to: cNode, streamId: stream.id });
        }
      }
    }

    const streamY =
      branchNodes.length > 0
        ? (branchNodes[0].y + branchNodes[branchNodes.length - 1].y) / 2
        : streamStartY;

    if (branchNodes.length === 0) {
      currentY += NODE_H + V_GAP + 14;
    } else {
      currentY += 18;
    }

    const sNode = {
      id: `stream:${stream.id}`,
      streamId: stream.id,
      type: 'stream',
      label: stream.name,
      sublabel: `${stream.branches.length} pathways`,
      expanded: isStreamOpen,
      x: COL_X[1],
      y: streamY,
      w: NODE_W,
      h: NODE_H,
      highlighted: autoExpandStreams.has(stream.id),
    };
    streamNodes.push(sNode);
    nodes.push(sNode);

    for (const bNode of branchNodes) {
      edges.push({ from: sNode, to: bNode, streamId: stream.id });
    }
  }

  const rootY =
    streamNodes.length > 0 ? (streamNodes[0].y + streamNodes[streamNodes.length - 1].y) / 2 : 120;

  const rootNode = {
    id: 'root',
    type: 'root',
    label: 'Careerport Map',
    sublabel: `${ALL_CAREERS.length} verified careers`,
    x: COL_X[0],
    y: rootY,
    w: NODE_W - 20,
    h: NODE_H,
  };
  nodes.push(rootNode);

  for (const sNode of streamNodes) {
    edges.push({ from: rootNode, to: sNode, streamId: sNode.streamId });
  }

  const totalHeight = Math.max(480, currentY + 60);
  const totalWidth = 1180;

  return { nodes, edges, totalWidth, totalHeight, matchCount: matchedCareerIds.size };
}

function renderTreeCanvas(state, escapeHtml) {
  const layout = buildTreeLayout(state);
  const { zoom, panX, panY } = state.mapTransform;
  const selectedCareer = state.mapSelectedCareerId ? getCareerById(state.mapSelectedCareerId) : null;
  const related = selectedCareer ? getRelatedCareers(selectedCareer) : [];

  const streamColors = {
    humanities: '#be123c',
    commerce: '#b45309',
    science: '#1d4ed8',
  };

  const edgesSvg = layout.edges
    .map((e) => {
      const x1 = e.from.x + e.from.w;
      const y1 = e.from.y + e.from.h / 2;
      const x2 = e.to.x;
      const y2 = e.to.y + e.to.h / 2;
      const mx = (x1 + x2) / 2;
      const stroke = streamColors[e.streamId] || '#64748b';
      return `<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-opacity="0.38" stroke-width="2" />`;
    })
    .join('');

  const nodesHtml = layout.nodes
    .map((n) => {
      const cls = [
        'vmap-node',
        `vmap-node-${n.type}`,
        n.streamId ? `vmap-stream-${n.streamId}` : '',
        n.highlighted ? 'vmap-highlighted' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const icon = n.type === 'stream' || n.type === 'branch' ? (n.expanded ? '▾ ' : '▸ ') : '';
      const dataAttr =
        n.type === 'stream'
          ? `data-map-toggle-stream="${n.streamId}"`
          : n.type === 'branch'
          ? `data-map-toggle-branch="${n.branchId}"`
          : n.type === 'career'
          ? `data-map-select-career="${n.careerId}"`
          : '';

      return `
        <button
          class="${cls}"
          style="left:${n.x}px; top:${n.y}px; width:${n.w}px; height:${n.h}px;"
          ${dataAttr}
          title="${escapeHtml(n.label)}"
        >
          <span class="vmap-node-title">${icon}${escapeHtml(n.label)}</span>
          <span class="vmap-node-sub">${escapeHtml(n.sublabel || '')}</span>
        </button>
      `;
    })
    .join('');

  // Minimap scaling
  const miniW = 170;
  const miniH = 110;
  const scaleX = miniW / layout.totalWidth;
  const scaleY = miniH / layout.totalHeight;
  const miniDots = layout.nodes
    .map(
      (n) =>
        `<rect x="${Math.round(n.x * scaleX)}" y="${Math.round(n.y * scaleY)}" width="${Math.max(
          4,
          Math.round(n.w * scaleX)
        )}" height="${Math.max(3, Math.round(n.h * scaleY))}" rx="1.5" fill="${
          n.highlighted ? '#0f766e' : streamColors[n.streamId] || '#334155'
        }" opacity="0.75" />`
    )
    .join('');

  return `
    <div class="vmap-workspace">
      <div class="vmap-viewport" id="vmap-viewport">
        <div
          class="vmap-stage"
          id="vmap-stage"
          style="width:${layout.totalWidth}px; height:${layout.totalHeight}px; transform: translate(${panX}px, ${panY}px) scale(${zoom});"
        >
          <svg class="vmap-svg" width="${layout.totalWidth}" height="${layout.totalHeight}">
            ${edgesSvg}
          </svg>
          ${nodesHtml}
        </div>

        <!-- Zoom & Pan Controls -->
        <div class="vmap-controls">
          <button class="btn btn-secondary btn-sm" id="vmap-zoom-in" title="Zoom in">+</button>
          <button class="btn btn-secondary btn-sm" id="vmap-zoom-out" title="Zoom out">−</button>
          <button class="btn btn-secondary btn-sm" id="vmap-fit">Fit</button>
          <button class="btn btn-secondary btn-sm" id="vmap-reset">Reset</button>
        </div>

        <!-- Minimap -->
        <div class="vmap-minimap" id="vmap-minimap" title="Minimap overview (click to recenter)">
          <svg width="${miniW}" height="${miniH}" viewBox="0 0 ${miniW} ${miniH}">
            ${miniDots}
          </svg>
          <span class="vmap-minimap-label">Minimap · ${Math.round(zoom * 100)}%</span>
        </div>
      </div>

      <!-- Inspector Panel when a Career Node is Clicked -->
      ${
        selectedCareer
          ? `<aside class="vmap-inspector">
               <div class="card-top">
                 <span class="badge badge-neutral">${escapeHtml(selectedCareer.stream)}</span>
                 <button class="btn btn-ghost btn-sm" id="vmap-close-inspector">✕</button>
               </div>
               <h3 style="margin:8px 0 4px;">${escapeHtml(selectedCareer.name)}</h3>
               <p style="font-size:0.84rem; color:var(--text-muted); margin-top:0;">
                 ${escapeHtml(selectedCareer.parentCategory)} · ${escapeHtml(selectedCareer.subjectCombination)}
               </p>
               <div class="elig-label" style="margin-top:10px;">Related Degrees</div>
               <ul class="compact-list">
                 ${selectedCareer.relatedDegrees.slice(0, 3).map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
               </ul>
               <div class="elig-label" style="margin-top:12px;">Related &amp; Alternative Careers</div>
               <div class="chip-list">
                 ${related
                   .map(
                     (r) =>
                       `<button class="chip" style="cursor:pointer;" data-map-select-career="${r.id}">${escapeHtml(
                         r.name
                       )}</button>`
                   )
                   .join('')}
               </div>
               <div style="margin-top:16px; display:grid; gap:8px;">
                 <button class="btn btn-primary btn-sm" data-open-career="${selectedCareer.id}">
                   Open Full Career Profile →
                 </button>
               </div>
             </aside>`
          : ''
      }
    </div>
  `;
}

function renderRelationshipGraph(escapeHtml) {
  return `
    <div class="graph-grid">
      ${INTERDISCIPLINARY_PATHWAYS.map(
        (ip) => `
        <article class="card">
          <div class="elig-label">Cross-Stream Interdisciplinary Bridge</div>
          <h3 class="card-title">${escapeHtml(ip.title)}</h3>
          <div class="pathway-strip" style="margin-top:8px; padding:10px;">
            ${ip.steps
              .map(
                (step, idx) =>
                  `<span class="chip">${escapeHtml(step)}</span>${
                    idx < ip.steps.length - 1 ? '<span class="pathway-arrow">→</span>' : ''
                  }`
              )
              .join('')}
          </div>
          <p class="card-desc" style="margin-top:8px;">${escapeHtml(ip.explanation)}</p>
          <div style="font-size:0.82rem; color:var(--text-muted);">
            <strong>Bridge Requirements:</strong> ${escapeHtml(ip.additionalQualifications.join('; '))}
          </div>
          <div class="card-actions">
            <button class="btn btn-primary btn-sm" data-open-career="${ip.targetCareerId}">
              Open Target Career Profile →
            </button>
          </div>
        </article>
      `
      ).join('')}
    </div>
  `;
}

export function renderVisualMap(state, escapeHtml) {
  const mode = state.mapMode || 'tree';

  return `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Map navigation">
        <button class="crumb-btn" data-nav="home">Home</button>
        <span class="crumb-sep">›</span>
        <span class="crumb-current">Interactive Career Map</span>
        ${
          state.mapSelectedCareerId && getCareerById(state.mapSelectedCareerId)
            ? `<span class="crumb-sep">›</span>
               <span class="crumb-current">${escapeHtml(getCareerById(state.mapSelectedCareerId).name)}</span>`
            : ''
        }
      </nav>

      <div class="section-header">
        <div>
          <h1 class="section-title serif-display">Visual Career Map</h1>
          <p class="section-sub">
            Progressively expand streams and branches, zoom &amp; pan smoothly, or switch to the Interdisciplinary Graph View.
          </p>
        </div>
        <div class="filter-pills">
          <button class="pill-btn ${mode === 'tree' ? 'active' : ''}" data-map-mode="tree">
            Hierarchical Tree View
          </button>
          <button class="pill-btn ${mode === 'graph' ? 'active' : ''}" data-map-mode="graph">
            Interdisciplinary Graph View
          </button>
        </div>
      </div>

      ${
        mode === 'tree'
          ? `<div class="toolbar">
               <input
                 type="search"
                 id="vmap-search"
                 class="search-input"
                 placeholder="Search &amp; highlight any career node (e.g. Quantitative, Actuary, Pilot, Psychology)..."
                 value="${escapeHtml(state.mapSearch || '')}"
               />
               <button class="btn btn-secondary btn-sm" id="vmap-collapse-all">Collapse Branches</button>
             </div>
             ${renderTreeCanvas(state, escapeHtml)}`
          : renderRelationshipGraph(escapeHtml)
      }
    </div>
  `;
}
