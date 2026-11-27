import { ACADEMIC_STREAMS, FIELDS_TAXONOMY } from './taxonomy.js';
import { hydrateUniverseCareers } from './universeCareers.js';
import { generateCatalog2000 } from './catalog2000.js';
import { DEGREES_CATALOG, ENTRANCE_EXAMS_CATALOG } from './educationCatalog.js';

export { ACADEMIC_STREAMS, FIELDS_TAXONOMY, DEGREES_CATALOG, ENTRANCE_EXAMS_CATALOG };

const flagship = hydrateUniverseCareers();
const flagshipIds = new Set(flagship.map((c) => c.id));
const expandedCatalog = generateCatalog2000(flagshipIds);

export const DATABASE_VERSION = '2026.11.27-v4';
export const ALL_CAREERS = [...flagship, ...expandedCatalog];

const careerMap = new Map(ALL_CAREERS.map((c) => [c.id, c]));
const fieldMap = new Map(FIELDS_TAXONOMY.map((f) => [f.id, f]));
const fieldCareersMap = new Map(FIELDS_TAXONOMY.map((f) => [f.id, []]));

for (const career of ALL_CAREERS) {
  const seenFieldsForCareer = new Set();
  for (const link of career.fields) {
    if (fieldCareersMap.has(link.fieldId) && !seenFieldsForCareer.has(link.fieldId)) {
      seenFieldsForCareer.add(link.fieldId);
      fieldCareersMap.get(link.fieldId).push(career);
    }
  }
}

// Populate relatedCareers for catalog items that don't have explicit links yet
for (const career of ALL_CAREERS) {
  if (!career.relatedCareers || career.relatedCareers.length === 0) {
    const siblings = (fieldCareersMap.get(career.domain) || [])
      .filter((other) => other.id !== career.id)
      .slice(0, 4)
      .map((other) => other.id);
    career.relatedCareers = siblings;
  }
}

export function getCareerById(id) {
  return careerMap.get(id) || null;
}

export function getFieldById(id) {
  return fieldMap.get(id) || null;
}

export function getCareersForField(fieldId) {
  return fieldCareersMap.get(fieldId) || [];
}

export function getConnectedCareers(careerId) {
  const target = getCareerById(careerId);
  if (!target) return { direct: [], bySkill: [], byIndustry: [], byDegree: [] };

  const direct = (target.relatedCareers || []).map((id) => careerMap.get(id)).filter(Boolean);
  const directIds = new Set(direct.map((d) => d.id));

  const targetSkills = new Set(target.skills.map((s) => s.toLowerCase()));
  const targetIndustries = new Set(target.industries.map((i) => i.toLowerCase()));
  const targetDegrees = new Set(target.recommendedDegrees.map((d) => d.name.toLowerCase()));

  const bySkill = [];
  const byIndustry = [];
  const byDegree = [];

  for (const other of ALL_CAREERS) {
    if (other.id === target.id || directIds.has(other.id)) continue;

    if (bySkill.length < 4) {
      const sharedSkills = other.skills.filter((s) => targetSkills.has(s.toLowerCase()));
      if (sharedSkills.length > 0) bySkill.push({ career: other, shared: sharedSkills });
    }

    if (byIndustry.length < 4) {
      const sharedInd = other.industries.filter((i) => targetIndustries.has(i.toLowerCase()));
      if (sharedInd.length > 0) byIndustry.push({ career: other, shared: sharedInd });
    }

    if (byDegree.length < 4) {
      const sharedDeg = other.recommendedDegrees.filter((d) => targetDegrees.has(d.name.toLowerCase()));
      if (sharedDeg.length > 0) byDegree.push({ career: other, shared: sharedDeg.map((x) => x.name) });
    }

    if (bySkill.length >= 4 && byIndustry.length >= 4 && byDegree.length >= 4) break;
  }

  return { direct, bySkill, byIndustry, byDegree };
}

export function getCareersForDegree(degreeObj) {
  if (!degreeObj) return [];
  const kws = degreeObj.matchKeywords || [];
  return ALL_CAREERS.filter((c) => {
    const text = `${c.title} ${c.subdomain} ${c.recommendedDegrees.map((d) => d.name).join(' ')}`.toLowerCase();
    return kws.some((kw) => text.includes(kw));
  });
}

export function getCareersForExam(examObj) {
  if (!examObj) return [];
  const kws = examObj.keywords || [];
  return ALL_CAREERS.filter((c) => {
    const text = `${c.title} ${c.subdomain} ${(c.entranceExams || []).join(' ')}`.toLowerCase();
    return kws.some((kw) => text.includes(kw));
  });
}

export function getFilterOptions() {
  return {
    streams: ACADEMIC_STREAMS.map((s) => s.name),
    scienceCombos: ['PCM', 'PCB', 'PCMB', 'Not required'],
    fields: FIELDS_TAXONOMY.map((f) => ({ id: f.id, name: f.name })),
    industries: Array.from(new Set(ALL_CAREERS.flatMap((c) => c.industries))).sort().slice(0, 60),
    employmentTypes: Array.from(new Set(ALL_CAREERS.flatMap((c) => c.employmentTypes))).sort(),
  };
}

export function searchCareers(query, filters = {}) {
  const q = (query || '').trim().toLowerCase();

  return ALL_CAREERS.filter((c) => {
    if (filters.stream && filters.stream !== 'All') {
      if (!c.academicEligibility.includes(filters.stream)) return false;
    }
    if (filters.scienceCombo && filters.scienceCombo !== 'All') {
      if (filters.scienceCombo === 'PCMB') {
        if (!['PCM', 'PCB', 'PCMB'].includes(c.scienceCombo) && c.scienceCombo !== 'Not required') return false;
      } else if (c.scienceCombo !== filters.scienceCombo && c.scienceCombo !== 'Not required') {
        return false;
      }
    }
    if (filters.fieldId && filters.fieldId !== 'All') {
      if (!c.fields.some((f) => f.fieldId === filters.fieldId)) return false;
    }
    if (filters.industry && filters.industry !== 'All') {
      if (!c.industries.includes(filters.industry)) return false;
    }
    if (filters.employmentType && filters.employmentType !== 'All') {
      if (!c.employmentTypes.includes(filters.employmentType)) return false;
    }

    if (!q) return true;

    const blob = [
      c.title,
      c.description,
      c.subdomain,
      ...c.specialisations,
      ...c.jobTitles,
      ...c.skills,
      ...c.tools,
      ...c.industries,
      ...c.recommendedDegrees.map((d) => d.name),
      ...c.fields.map((f) => `${getFieldById(f.fieldId)?.name || ''} ${f.subcategory}`),
    ]
      .join(' ')
      .toLowerCase();

    return blob.includes(q);
  });
}

export function validateDatabaseIntegrity() {
  const seenIds = new Set();
  const duplicateIds = [];
  const brokenLinks = [];
  const unmappedFields = [];
  let totalFieldLinks = 0;

  for (const c of ALL_CAREERS) {
    if (seenIds.has(c.id)) duplicateIds.push(c.id);
    seenIds.add(c.id);

    totalFieldLinks += c.fields.length;
    for (const f of c.fields) {
      if (!fieldMap.has(f.fieldId)) unmappedFields.push(`${c.id} -> ${f.fieldId}`);
    }
    for (const relId of c.relatedCareers) {
      if (!careerMap.has(relId)) brokenLinks.push(`${c.id} -> ${relId}`);
    }
  }

  return {
    version: DATABASE_VERSION,
    totalUniqueCareers: ALL_CAREERS.length,
    totalFields: FIELDS_TAXONOMY.length,
    totalFieldLinks,
    totalDegrees: DEGREES_CATALOG.length,
    totalExams: ENTRANCE_EXAMS_CATALOG.length,
    duplicateIds,
    brokenLinks,
    unmappedFields,
    isHealthy: duplicateIds.length === 0 && brokenLinks.length === 0 && unmappedFields.length === 0,
  };
}
