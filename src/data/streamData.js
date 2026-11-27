import { OFFICIAL_SOURCES, LAST_VERIFIED_DATE } from './sources.js';

function s(keys) {
  return keys.map((k) => OFFICIAL_SOURCES[k]).filter(Boolean);
}

// Helper to create a compact branch entry that hydrates into a full 22-field career record
function c(id, name, opts = {}) {
  return { id, name, ...opts };
}

export const STREAM_DEFAULTS = {
  'Humanities / Arts': {
    stream: 'Humanities / Arts',
    subjectCombination: 'Humanities',
    requiredSubjects: ['Any Class 12 Humanities / Arts subjects (e.g. History, Political Science, Psychology, Economics, English)'],
    alternativeEligibleStreams: ['Science (open to all streams after Class 12)', 'Commerce (open to all streams after Class 12)'],
    qualificationLevel: 'Undergraduate',
    degreeType: 'B.A. / B.F.A.',
    studyDuration: '3–4 years',
    careerLevel: 'Entry / Foundation',
    entranceExams: ['CUET-UG (NTA)', 'University-specific liberal arts / subject entrances'],
    industries: ['Education & Research', 'Public Policy & NGOs', 'Media & Publishing', 'Corporate Advisory'],
    salaryInfo: {
      india: 'Varies by sector & employer (Entry-level public/NGO roles follow govt pay scales or institutional bands)',
      international: 'Varies by country & role (see BLS Occupational Outlook Handbook)',
      status: 'varies',
      note: 'Private sector & creative compensation varies widely by city, portfolio, and institution.',
    },
    employmentOutlook: 'Steady demand in policy, research, communications, education, and human-centred tech roles.',
    sources: s(['UGC', 'NTA', 'NCS']),
    traits: { analytical: 65, creative: 75, people: 88, business: 45, handsOn: 55, research: 88 },
  },
  Commerce: {
    stream: 'Commerce',
    subjectCombination: 'Commerce',
    requiredSubjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics / Applied Mathematics (recommended for Finance/Quant)'],
    alternativeEligibleStreams: ['Science (eligible for almost all Commerce & Finance degrees)', 'Humanities / Arts (eligible for BBA, B.Com, Economics & Management; Math required for Quant/Actuarial)'],
    qualificationLevel: 'Undergraduate',
    degreeType: 'B.Com / BBA',
    studyDuration: '3–4 years',
    careerLevel: 'Entry / Foundation',
    entranceExams: ['CUET-UG (NTA)', 'IPMAT / NPAT / SET', 'CAT / GMAT (Postgraduate)'],
    industries: ['Banking & Financial Services', 'Consulting & Audit', 'Corporate Strategy', 'E-Commerce & Technology'],
    salaryInfo: {
      india: 'Varies by firm tier, city & credentials (CA/CFA/MBA significantly influence bands)',
      international: 'Varies by country & financial hub (see BLS Business & Financial Occupations)',
      status: 'varies',
      note: 'Verify exact institutional pay scales via official placement reports and NCS.',
    },
    employmentOutlook: 'Strong growth across financial analytics, corporate governance, digital commerce, and advisory.',
    sources: s(['UGC', 'NTA', 'NCS']),
    traits: { analytical: 85, creative: 45, people: 70, business: 94, handsOn: 55, research: 70 },
  },
  Science: {
    stream: 'Science',
    subjectCombination: 'PCM',
    requiredSubjects: ['Physics', 'Chemistry', 'Mathematics'],
    alternativeEligibleStreams: ['Commerce / Humanities (only for non-lab tech/data/design roles via bridge courses or BCA/B.Des)'],
    qualificationLevel: 'Undergraduate',
    degreeType: 'B.Tech / B.E.',
    studyDuration: '4–5 years',
    careerLevel: 'Entry / Foundation',
    entranceExams: ['JEE Main / JEE Advanced (NTA/IITs)', 'BITSAT', 'State Engineering CETs', 'CUET-UG'],
    industries: ['Technology & Software', 'R&D Laboratories', 'Healthcare & Life Sciences', 'Manufacturing & Infrastructure'],
    salaryInfo: {
      india: 'Varies by institution, specialisation & sector (Govt R&D follows 7th CPC Pay Levels)',
      international: 'Varies by country & specialisation (see BLS STEM Occupations)',
      status: 'varies',
      note: 'Refer to AICTE, NMC, or NCS portals for verified sector benchmarks.',
    },
    employmentOutlook: 'High structural demand in AI, data, healthcare, clean energy, and core engineering.',
    sources: s(['AICTE', 'NTA', 'NCS']),
    traits: { analytical: 92, creative: 55, people: 48, business: 45, handsOn: 88, research: 85 },
  },
};

// Complete Academic Pathways Tree
export const RAW_ACADEMIC_TREE = [
  {
    id: 'humanities',
    name: 'Humanities / Arts',
    description: '22 subject pathways spanning social sciences, law, public policy, languages, design, and creative industries.',
    branches: [
      {
        id: 'hum-history',
        name: 'History',
        careers: [
          c('historian', 'Historian', {
            relatedDegrees: ['B.A. (Hons) History', 'M.A. History', 'Ph.D. in History'],
            specialisations: ['Ancient & Medieval History', 'Modern & Contemporary History', 'Economic History'],
            jobTitles: ['Historian', 'Historical Researcher', 'Heritage Consultant'],
            entranceExams: ['CUET-UG', 'CUET-PG', 'UGC-NET'],
            skillsRequired: ['Archival Research', 'Historiography', 'Critical Writing', 'Source Verification'],
            careerProgression: ['Research Assistant', 'Archival Historian', 'Senior Historian / Fellow', 'Professor / Museum Director'],
            industries: ['Universities', 'Archives & Museums', 'Publishing & Documentary Media'],
            sources: s(['UGC', 'NTA', 'NCS']),
          }),
          c('archaeologist', 'Archaeologist', {
            relatedDegrees: ['B.A. History / Archaeology', 'M.A. Archaeology', 'PG Diploma in Archaeology (ASI)'],
            specialisations: ['Field Excavation', 'Epigraphy & Numismatics', 'Conservation Archaeology'],
            jobTitles: ['Field Archaeologist', 'ASI Conservation Officer', 'Heritage Specialist'],
            entranceExams: ['CUET-PG', 'UPSC / SSC Selection for ASI'],
            skillsRequired: ['Excavation Methods', 'GIS Mapping', 'Material Dating', 'Documentation'],
            sources: s(['UGC', 'UPSC']),
          }),
          c('museum-curator', 'Museum Curator', {
            relatedDegrees: ['B.A. History / Fine Arts', 'M.A. Museology'],
            specialisations: ['Art Curation', 'Natural History Curation', 'Digital Heritage'],
            jobTitles: ['Museum Curator', 'Archivist', 'Exhibition Designer'],
          }),
        ],
      },
      {
        id: 'hum-polsci',
        name: 'Political Science',
        careers: [
          c('political-analyst', 'Political Analyst', {
            relatedDegrees: ['B.A. (Hons) Political Science', 'M.A. Political Science'],
            specialisations: ['Electoral Analysis', 'Comparative Politics', 'Legislative Research'],
            jobTitles: ['Political Analyst', 'Political Consultant', 'Legislative Assistant'],
            skillsRequired: ['Policy Analysis', 'Survey Data Interpretation', 'Public Speaking'],
          }),
          c('policy-researcher', 'Policy Researcher', {
            relatedDegrees: ['B.A. Political Science / Economics', 'Master of Public Policy (MPP)'],
            specialisations: ['Governance & Welfare Policy', 'Digital & AI Policy', 'Urban Policy'],
            jobTitles: ['Policy Researcher', 'Policy Analyst', 'Think Tank Fellow'],
            alternativeEligibleStreams: ['Science (via MPP / LAMP Fellowship)', 'Commerce (via MPP)'],
            alternativePathways: [{ title: 'Science/Commerce to Public Policy', fromStreams: ['Science', 'Commerce'], steps: ['Complete any Bachelor’s degree', 'Apply for LAMP Fellowship or MPP/M.A. Public Policy'], additionalQualifications: ['Policy writing portfolio'] }],
          }),
        ],
      },
      {
        id: 'hum-sociology',
        name: 'Sociology',
        careers: [
          c('sociologist', 'Sociologist & Social Researcher', {
            relatedDegrees: ['B.A. Sociology', 'M.A. Sociology', 'Ph.D.'],
            specialisations: ['Urban Sociology', 'Development Studies', 'Quantitative Social Research'],
            jobTitles: ['Sociologist', 'Social Researcher', 'UX Ethnographer'],
          }),
          c('community-dev-specialist', 'Community Development Specialist', {
            relatedDegrees: ['B.A. Sociology / Social Work', 'M.A. Development Studies'],
            specialisations: ['Rural Livelihoods', 'CSR Program Management', 'Grassroots Advocacy'],
            jobTitles: ['Community Development Officer', 'CSR Manager', 'Program Coordinator'],
          }),
        ],
      },
      {
        id: 'hum-psychology',
        name: 'Psychology',
        careers: [
          c('clinical-psychologist', 'Clinical Psychologist', {
            relatedDegrees: ['B.A. / B.Sc. Psychology', 'M.A. / M.Sc. Clinical Psychology', 'M.Phil Clinical Psychology / Psy.D'],
            specialisations: ['Adult Psychopathology', 'Child & Adolescent Therapy', 'Neuropsychology'],
            jobTitles: ['Clinical Psychologist', 'Psychotherapist'],
            requiredQualifications: ['4-year/3-year UG + RCI-recognised PG/M.Phil in Clinical Psychology'],
            professionalCertifications: ['RCI Central Rehabilitation Register (CRR) License (mandatory for clinical practice in India)'],
            alternativeEligibleStreams: ['Science (PCB/PCM students eligible for B.Sc./B.A. Psychology)', 'Commerce'],
            sources: s(['RCI', 'UGC', 'NTA']),
          }),
          c('counselling-psychologist', 'Counselling Psychologist', {
            relatedDegrees: ['B.A. / B.Sc. Psychology', 'M.A. / M.Sc. Counselling Psychology'],
            specialisations: ['School & Career Counselling', 'Family Therapy', 'Workplace Well-being'],
            jobTitles: ['Counselling Psychologist', 'School Counsellor', 'Career Counsellor'],
          }),
          c('cognitive-hci-specialist', 'Cognitive Science & HCI Specialist', {
            relatedDegrees: ['B.A. / B.Sc. Psychology', 'M.Sc. Cognitive Science', 'M.Des / HCI'],
            specialisations: ['Human-Computer Interaction (HCI)', 'UX Research', 'Cognitive Ergonomics'],
            jobTitles: ['UX Researcher', 'Human Factors Specialist', 'Cognitive Scientist'],
            alternativeEligibleStreams: ['Science (CS/Biology)', 'Commerce'],
            alternativePathways: [{ title: 'Humanities Psychology to Tech HCI', fromStreams: ['Humanities / Arts'], steps: ['Complete B.A./B.Sc. Psychology', 'Pursue M.Sc. Cognitive Science (IIT Gandhinagar/Delhi) or M.Des HCI'], additionalQualifications: ['Usability testing & research methods'] }],
          }),
        ],
      },
      {
        id: 'hum-philosophy',
        name: 'Philosophy',
        careers: [
          c('ethics-ai-researcher', 'Ethics & AI Governance Researcher', {
            relatedDegrees: ['B.A. Philosophy', 'M.A. Philosophy / Applied Ethics'],
            specialisations: ['AI Ethics & Safety', 'Bioethics', 'Corporate Governance Ethics'],
            jobTitles: ['Ethics Researcher', 'AI Governance Specialist', 'Bioethicist'],
            alternativeEligibleStreams: ['Science', 'Commerce'],
          }),
          c('philosopher-academic', 'Philosopher & Academic Researcher', {
            relatedDegrees: ['B.A. (Hons) Philosophy', 'M.A.', 'Ph.D.'],
            specialisations: ['Logic & Epistemology', 'Political Philosophy', 'Indian Philosophy'],
            jobTitles: ['Academic Researcher', 'University Lecturer', 'Logic Specialist'],
            entranceExams: ['CUET-UG', 'CUET-PG', 'UGC-NET'],
          }),
        ],
      },
      {
        id: 'hum-geography',
        name: 'Geography',
        careers: [
          c('gis-analyst', 'GIS Analyst & Geospatial Scientist', {
            relatedDegrees: ['B.A. / B.Sc. Geography', 'M.Sc. Geoinformatics / GIS'],
            specialisations: ['Remote Sensing', 'Spatial Data Science', 'Climate & Disaster Mapping'],
            jobTitles: ['GIS Analyst', 'Geospatial Scientist', 'Cartographer'],
            skillsRequired: ['QGIS / ArcGIS', 'Python / R Spatial', 'Satellite Imagery Analysis'],
            alternativeEligibleStreams: ['Science (PCM/PCB)'],
          }),
          c('urban-planner-geo', 'Urban & Regional Planner', {
            relatedDegrees: ['B.Plan', 'B.A./B.Sc. Geography + M.Plan'],
            specialisations: ['Transit Planning', 'Smart Cities', 'Environmental Planning'],
            jobTitles: ['Urban Planner', 'Regional Planner', 'Transport Planner'],
            sources: s(['AICTE', 'UGC']),
          }),
        ],
      },
      {
        id: 'hum-economics',
        name: 'Economics',
        careers: [
          c('economist-hum', 'Economist & Economic Researcher', {
            relatedDegrees: ['B.A. (Hons) Economics', 'M.A. / M.Sc. Economics', 'Ph.D.'],
            requiredSubjects: ['Mathematics (strongly required by top Indian Economics programmes like DU/ISI/DSE)'],
            specialisations: ['Macroeconomics', 'Development Economics', 'Econometrics'],
            jobTitles: ['Economist', 'Economic Researcher', 'Development Economist'],
            alternativeEligibleStreams: ['Commerce', 'Science'],
            entranceExams: ['CUET-UG', 'ISI Admission Test', 'IIT JAM (Economics)'],
            sources: s(['UGC', 'NTA', 'NCS']),
          }),
          c('economic-data-analyst', 'Economic & Policy Data Analyst', {
            relatedDegrees: ['B.A. Economics', 'M.A. Economics / Data Analytics'],
            specialisations: ['Labour Market Analytics', 'Impact Evaluation', 'Competition Economics'],
            jobTitles: ['Economic Data Analyst', 'Policy Data Scientist', 'Research Associate'],
            skillsRequired: ['Stata / R / Python', 'Econometrics', 'SQL', 'Causal Inference'],
          }),
        ],
      },
      {
        id: 'hum-english',
        name: 'English and Literature',
        careers: [
          c('author-editor', 'Author, Editor & Publishing Specialist', {
            relatedDegrees: ['B.A. (Hons) English', 'M.A. English Literature', 'Publishing Diplomas'],
            specialisations: ['Fiction & Non-Fiction Writing', 'Commissioning & Copy Editing', 'Literary Criticism'],
            jobTitles: ['Author', 'Commissioning Editor', 'Literary Critic', 'Managing Editor'],
          }),
          c('content-strategist-hum', 'Content Strategist & UX Writer', {
            relatedDegrees: ['B.A. English / Journalism / Liberal Arts'],
            specialisations: ['UX Microcopy', 'Brand Storytelling', 'Technical Documentation'],
            jobTitles: ['Content Strategist', 'UX Writer', 'Copywriter'],
            alternativeEligibleStreams: ['Commerce', 'Science'],
          }),
        ],
      },
      {
        id: 'hum-languages',
        name: 'Foreign Languages',
        careers: [
          c('translator-interpreter', 'Translator & Conference Interpreter', {
            relatedDegrees: ['B.A. Foreign Languages (French, German, Japanese, Spanish, Mandarin)', 'M.A. Translation Studies'],
            specialisations: ['Diplomatic Interpretation', 'Legal & Technical Translation', 'Media Localisation'],
            jobTitles: ['Interpreter', 'Translator', 'Localisation Specialist'],
            entranceExams: ['CUET-UG', 'JNU / EFLU Entrances', 'JLPT / DELF / Goethe Certifications'],
          }),
          c('computational-linguist', 'Linguist & Language Data Specialist', {
            relatedDegrees: ['B.A. Linguistics / Languages', 'M.A. Computational Linguistics'],
            specialisations: ['NLP Annotation & Evaluation', 'Phonetics', 'Multilingual AI'],
            jobTitles: ['Linguist', 'Language Specialist', 'Foreign Language Teacher'],
          }),
        ],
      },
      {
        id: 'hum-anthropology',
        name: 'Anthropology',
        careers: [
          c('anthropologist', 'Anthropologist & Cultural Researcher', {
            relatedDegrees: ['B.A. / B.Sc. Anthropology', 'M.A. / M.Sc. Anthropology'],
            specialisations: ['Cultural Anthropology', 'Biological Anthropology', 'Corporate Ethnography'],
            jobTitles: ['Anthropologist', 'Cultural Researcher', 'Design Ethnographer'],
          }),
        ],
      },
      {
        id: 'hum-fine-arts',
        name: 'Fine Arts',
        careers: [
          c('fine-artist-illustrator', 'Fine Artist, Illustrator & Art Director', {
            relatedDegrees: ['BFA (Bachelor of Fine Arts)', 'MFA'],
            specialisations: ['Painting & Sculpture', 'Editorial Illustration', 'Concept Art'],
            jobTitles: ['Visual Artist', 'Concept Artist', 'Art Director', 'Illustrator'],
          }),
        ],
      },
      {
        id: 'hum-performing-arts',
        name: 'Performing Arts',
        careers: [
          c('performing-artist-director', 'Theatre, Dance & Music Practitioner', {
            relatedDegrees: ['B.A. / BPA Performing Arts', 'NSD / Conservatory Diplomas'],
            specialisations: ['Dramatic Arts', 'Classical & Contemporary Dance', 'Music Composition & Direction'],
            jobTitles: ['Actor / Theatre Director', 'Choreographer', 'Music Composer'],
          }),
        ],
      },
      {
        id: 'hum-journalism',
        name: 'Journalism and Mass Communication',
        careers: [
          c('journalist-hum', 'Journalist & Investigative Reporter', {
            relatedDegrees: ['BJMC / B.A. Journalism & Mass Communication', 'PG Diploma in Journalism (IIMC/ACJ)'],
            specialisations: ['Investigative & Data Journalism', 'Broadcast News', 'Documentary Filmmaking'],
            jobTitles: ['Journalist', 'News Anchor', 'Photojournalist', 'Documentary Filmmaker'],
          }),
        ],
      },
      {
        id: 'hum-social-work',
        name: 'Social Work',
        careers: [
          c('social-worker-hum', 'Medical, Psychiatric & Community Social Worker', {
            relatedDegrees: ['BSW (Bachelor of Social Work)', 'MSW (Master of Social Work)'],
            specialisations: ['Child Welfare', 'Public Health Social Work', 'NGO Program Leadership'],
            jobTitles: ['Social Worker', 'Child Welfare Specialist', 'Program Manager (NGO)'],
            entranceExams: ['CUET', 'TISS-NET / University MSW Entrances'],
          }),
        ],
      },
      {
        id: 'hum-education',
        name: 'Education',
        careers: [
          c('school-educator-hum', 'School Educator & Special Education Specialist', {
            relatedDegrees: ['B.A. / B.Sc. + B.Ed.', '4-Year ITEP', 'B.Ed. Special Education'],
            professionalCertifications: ['CTET / State TET (mandatory for government & many recognised schools)', 'RCI registration for Special Educators'],
            jobTitles: ['TGT / PGT Teacher', 'Special Educator', 'Curriculum Designer'],
            sources: s(['NCTE', 'RCI']),
          }),
        ],
      },
      {
        id: 'hum-law',
        name: 'Law',
        careers: [
          c('advocate-litigator', 'Advocate & Litigation Counsel', {
            relatedDegrees: ['5-Year Integrated LL.B (B.A./BBA LL.B)', '3-Year LL.B after graduation'],
            entranceExams: ['CLAT', 'AILET', 'SLAT', 'All India Bar Examination (AIBE)'],
            professionalCertifications: ['Bar Council of India (BCI) Enrollment & Certificate of Practice'],
            jobTitles: ['Criminal Lawyer', 'Civil Lawyer', 'Constitutional Lawyer', 'Judicial Magistrate'],
            alternativeEligibleStreams: ['Commerce', 'Science'],
            sources: s(['BCI', 'CLAT']),
          }),
          c('tech-ip-lawyer', 'Technology & Intellectual Property Lawyer', {
            relatedDegrees: ['B.A. LL.B / B.Tech + 3-Year LL.B', 'LL.M in IP & Tech Law'],
            specialisations: ['Data Privacy (DPDP/GDPR)', 'AI Governance', 'Patent & Software Licensing'],
            jobTitles: ['Technology Lawyer', 'IP Counsel', 'Privacy Counsel'],
            alternativeEligibleStreams: ['Science (CS/Engineering + 3-Year LL.B)', 'Commerce'],
            alternativePathways: [{ title: 'Science / CS to Technology Law', fromStreams: ['Science'], steps: ['Complete B.Tech / B.Sc. Computer Science', 'Complete 3-Year LL.B + pass AIBE / Patent Agent Exam'], additionalQualifications: ['AIBE / Patent Agent qualification'] }],
            sources: s(['BCI', 'CLAT']),
          }),
        ],
      },
      {
        id: 'hum-pub-admin',
        name: 'Public Administration',
        careers: [
          c('public-administrator', 'Public Administrator & Governance Specialist', {
            relatedDegrees: ['B.A. Public Administration', 'M.A. Public Administration / MPP'],
            specialisations: ['E-Governance', 'Municipal Administration', 'Public Finance'],
            jobTitles: ['Administrative Officer', 'Governance Consultant', 'Municipal Commissioner'],
          }),
        ],
      },
      {
        id: 'hum-ir',
        name: 'International Relations',
        careers: [
          c('ir-diplomacy-specialist', 'Foreign Policy & International Relations Specialist', {
            relatedDegrees: ['B.A. International Relations / Political Science', 'M.A. Diplomacy / IR'],
            specialisations: ['Geopolitics & Security', 'International Trade', 'Global Development'],
            jobTitles: ['Foreign Policy Analyst', 'Diplomat (IFS)', 'UN / Multilateral Program Officer'],
            entranceExams: ['CUET', 'UPSC Civil Services Examination (for IFS)'],
            sources: s(['UPSC', 'UGC']),
          }),
        ],
      },
      {
        id: 'hum-design',
        name: 'Design',
        careers: [
          c('ux-product-designer', 'UX / UI & Digital Product Designer', {
            relatedDegrees: ['B.Des (Bachelor of Design)', 'M.Des', 'Portfolio-based transition from any degree'],
            entranceExams: ['UCEED (IITs)', 'NID DAT', 'NIFT'],
            specialisations: ['Interaction Design', 'Design Systems', 'Product Design'],
            jobTitles: ['UX Designer', 'UI Designer', 'Product Designer', 'Graphic Designer'],
            alternativeEligibleStreams: ['Science', 'Commerce'],
            sources: s(['UCEED', 'UGC']),
          }),
          c('fashion-industrial-designer', 'Fashion & Industrial Designer', {
            relatedDegrees: ['B.Des Fashion / Industrial Design'],
            entranceExams: ['NIFT', 'NID DAT', 'UCEED'],
            jobTitles: ['Fashion Designer', 'Textile Designer', 'Industrial Designer'],
          }),
        ],
      },
      {
        id: 'hum-architecture',
        name: 'Architecture',
        careers: [
          c('architect-hum', 'Architect & Urban Designer', {
            relatedDegrees: ['B.Arch (5 years)', 'M.Arch'],
            requiredSubjects: ['Mathematics, Physics & Chemistry in Class 12 (mandatory under COA rules)'],
            alternativeEligibleStreams: ['Science (PCM) is the primary eligible route; Humanities students without PCM must complete bridge Math/Science eligibility per COA'],
            entranceExams: ['NATA (COA)', 'JEE Main Paper 2 (NTA)'],
            professionalCertifications: ['Council of Architecture (COA) Registration'],
            jobTitles: ['Architect', 'Landscape Architect', 'Urban Designer'],
            studyDuration: '5+ years',
            sources: s(['COA', 'NTA']),
          }),
        ],
      },
      {
        id: 'hum-civil-services',
        name: 'Civil Services',
        careers: [
          c('civil-servant-ias', 'Civil Servant (IAS / IPS / IFS / State PCS)', {
            relatedDegrees: ['Any recognised Bachelor’s degree (Arts, Commerce, or Science)'],
            entranceExams: ['UPSC Civil Services Examination (Prelims, Mains, Interview)', 'State PSC Examinations'],
            jobTitles: ['IAS Officer', 'IPS Officer', 'IFS Officer', 'State Civil Servant'],
            alternativeEligibleStreams: ['Science', 'Commerce'],
            salaryInfo: {
              india: '7th CPC Pay Level 10 (Entry ₹56,100 basic/month + allowances) up to Level 18 (Cabinet Secretary)',
              international: 'Not applicable (Domestic sovereign service; diplomatic postings include foreign allowances)',
              status: 'verified',
              note: 'Official Government of India 7th Central Pay Commission scale.',
            },
            sources: s(['UPSC']),
          }),
        ],
      },
      {
        id: 'hum-creative',
        name: 'Creative Industries',
        careers: [
          c('film-animation-creator', 'Film, Animation & Digital Media Creator', {
            relatedDegrees: ['B.Des Animation / Film', 'B.A. Film & Media Studies'],
            specialisations: ['3D Animation & VFX', 'Cinematography & Directing', 'Screenwriting & Sound Design'],
            jobTitles: ['Film Director', '3D Animator', 'VFX Artist', 'Screenwriter', 'Creative Director'],
            alternativeEligibleStreams: ['Science', 'Commerce'],
          }),
        ],
      },
    ],
  },

  {
    id: 'commerce',
    name: 'Commerce',
    description: '23 subject pathways covering accounting, finance, markets, quant finance, management, law, fintech, and hospitality.',
    branches: [
      {
        id: 'com-accounting',
        name: 'Accounting',
        careers: [
          c('chartered-accountant', 'Chartered Accountant (CA)', {
            relatedDegrees: ['ICAI CA (Foundation, Intermediate, Final + 3-year/2-year Articleship)', 'Often paired with B.Com'],
            requiredSubjects: ['Class 12 pass in any stream (Commerce, Science, or Arts)'],
            alternativeEligibleStreams: ['Science (eligible for CA Foundation)', 'Humanities / Arts (eligible for CA Foundation)'],
            entranceExams: ['ICAI CA Foundation / Intermediate / Final'],
            professionalCertifications: ['ICAI Membership & Certificate of Practice (mandatory for statutory audit)'],
            jobTitles: ['Statutory Auditor', 'Tax Partner', 'Financial Controller', 'CFO'],
            studyDuration: '4–5 years',
            sources: s(['ICAI']),
          }),
          c('cost-accountant', 'Cost & Management Accountant (CMA)', {
            relatedDegrees: ['ICMAI CMA Qualification', 'B.Com'],
            entranceExams: ['ICMAI CMA Foundation / Inter / Final'],
            professionalCertifications: ['ICMAI Membership'],
            jobTitles: ['Cost Accountant', 'Management Accountant', 'Internal Auditor'],
            sources: s(['ICMAI']),
          }),
        ],
      },
      {
        id: 'com-finance',
        name: 'Finance',
        careers: [
          c('corporate-finance-analyst', 'Corporate Finance Manager & FP&A Analyst', {
            relatedDegrees: ['B.Com (Hons)', 'BBA Finance', 'MBA Finance', 'CFA'],
            jobTitles: ['Financial Analyst', 'FP&A Manager', 'Treasury Analyst', 'Corporate Finance Manager'],
            sources: s(['UGC', 'CFA', 'NCS']),
          }),
        ],
      },
      {
        id: 'com-banking',
        name: 'Banking',
        careers: [
          c('credit-commercial-banker', 'Credit Analyst & Commercial Banker', {
            relatedDegrees: ['B.Com / BBA / Economics', 'MBA Finance'],
            entranceExams: ['IBPS PO / SBI PO (Public Sector Banks)', 'Campus / Lateral Hiring (Private Banks)'],
            jobTitles: ['Credit Analyst', 'Relationship Manager', 'Retail Banker', 'Probationary Officer'],
            alternativeEligibleStreams: ['Science', 'Humanities / Arts'],
          }),
        ],
      },
      {
        id: 'com-ib',
        name: 'Investment Banking',
        careers: [
          c('ib-analyst', 'Investment Banking & M&A Analyst', {
            relatedDegrees: ['B.Com (Hons) / BBA / B.A. Economics / B.Tech', 'MBA Finance (IIMs/XLRI) / CA / CFA'],
            specialisations: ['Mergers & Acquisitions (M&A)', 'Equity Capital Markets (ECM)', 'Debt Capital Markets (DCM)'],
            jobTitles: ['Investment Banking Analyst', 'M&A Associate', 'ECM / DCM Banker'],
            alternativeEligibleStreams: ['Science (Engineering + MBA/CFA is a major entry route)', 'Humanities (Economics)'],
            sources: s(['CFA', 'UGC']),
          }),
        ],
      },
      {
        id: 'com-im',
        name: 'Investment Management',
        careers: [
          c('portfolio-fund-manager', 'Portfolio Manager & Fund Manager', {
            relatedDegrees: ['B.Com / Economics / Engineering', 'CFA Charter', 'MBA Finance'],
            professionalCertifications: ['NISM Certifications (SEBI-mandated for mutual fund/advisory roles in India)', 'CFA'],
            jobTitles: ['Portfolio Manager', 'Mutual Fund Manager', 'Fixed Income Analyst', 'Hedge Fund Analyst'],
            sources: s(['CFA', 'NCS']),
          }),
        ],
      },
      {
        id: 'com-quant',
        name: 'Quantitative Finance',
        careers: [
          c('quant-researcher-com', 'Quantitative Researcher & Trader', {
            relatedDegrees: ['B.Tech / B.Sc. Mathematics & Statistics', 'M.Sc. Quantitative Finance / Financial Engineering'],
            requiredSubjects: ['Strong Class 12 Mathematics (Calculus, Probability, Linear Algebra)'],
            alternativeEligibleStreams: ['Science (PCM / Statistics is the primary route)', 'Commerce (with strong Mathematics + M.Sc. Quant/CQF)'],
            specialisations: ['Statistical Arbitrage', 'Derivatives Pricing', 'Market Risk Modelling (Risk Quant)'],
            jobTitles: ['Quantitative Researcher', 'Quantitative Trader', 'Quantitative Developer', 'Risk Quant'],
            skillsRequired: ['Stochastic Calculus', 'Python / C++', 'Probability & Statistics', 'Machine Learning'],
            sources: s(['CFA', 'BLS']),
          }),
        ],
      },
      {
        id: 'com-economics',
        name: 'Economics',
        careers: [
          c('applied-economist-com', 'Applied Economist & Financial Economist', {
            relatedDegrees: ['B.A. / B.Sc. Economics', 'M.A. / M.Sc. Economics'],
            requiredSubjects: ['Mathematics in Class 12 (required by most Honours Economics programmes)'],
            jobTitles: ['Macroeconomist', 'Behavioural Economist', 'Policy Analyst'],
            sources: s(['UGC', 'NTA']),
          }),
        ],
      },
      {
        id: 'com-mgmt',
        name: 'Business Management',
        careers: [
          c('management-consultant', 'Management & Strategy Consultant', {
            relatedDegrees: ['BBA / BMS / B.Com / B.Tech / B.A.', 'MBA / PGDM'],
            entranceExams: ['CAT', 'XAT', 'GMAT', 'IPMAT'],
            jobTitles: ['Strategy Consultant', 'Management Consultant', 'General Manager', 'Operations Manager'],
            alternativeEligibleStreams: ['Science', 'Humanities / Arts'],
          }),
        ],
      },
      {
        id: 'com-marketing',
        name: 'Marketing',
        careers: [
          c('brand-growth-marketer', 'Brand Manager & Growth Marketer', {
            relatedDegrees: ['BBA / BMS Marketing', 'MBA Marketing'],
            specialisations: ['Brand Management', 'Performance Marketing', 'Product Marketing'],
            jobTitles: ['Brand Manager', 'Growth Marketer', 'Performance Marketer', 'Product Marketing Manager'],
            alternativeEligibleStreams: ['Humanities / Arts', 'Science'],
          }),
        ],
      },
      {
        id: 'com-hr',
        name: 'Human Resources',
        careers: [
          c('hr-business-partner', 'HR Business Partner & Talent Specialist', {
            relatedDegrees: ['BBA / B.A. Psychology', 'MBA HR / M.A. HRM (XLRI, TISS)'],
            jobTitles: ['HR Business Partner', 'Talent Acquisition Specialist', 'Compensation Analyst'],
            alternativeEligibleStreams: ['Humanities / Arts', 'Science'],
          }),
        ],
      },
      {
        id: 'com-entrepreneurship',
        name: 'Entrepreneurship',
        careers: [
          c('founder-operator', 'Startup Founder & Venture Operator', {
            relatedDegrees: ['Any undergraduate degree', 'MBA / Entrepreneurship incubators'],
            jobTitles: ['Founder', 'Co-founder', 'Chief of Staff', 'Business Owner'],
            alternativeEligibleStreams: ['Science', 'Humanities / Arts'],
          }),
        ],
      },
      {
        id: 'com-analytics',
        name: 'Business Analytics',
        careers: [
          c('business-analytics-specialist', 'Business & Product Data Analyst', {
            relatedDegrees: ['BBA Business Analytics', 'B.Com / Economics + SQL/Python', 'MBA Business Analytics'],
            jobTitles: ['Business Intelligence Analyst', 'Product Analyst', 'Business Analytics Consultant'],
            skillsRequired: ['SQL', 'Excel / Power BI / Tableau', 'Python / R', 'A/B Testing'],
            alternativeEligibleStreams: ['Science', 'Humanities / Arts'],
          }),
        ],
      },
      {
        id: 'com-insurance',
        name: 'Insurance and Actuarial Science',
        careers: [
          c('actuary', 'Actuary & Underwriting Risk Specialist', {
            relatedDegrees: ['B.Sc. Actuarial Science / Mathematics / Statistics / B.Com', 'IAI / IFoA Actuarial Exams'],
            requiredSubjects: ['Mathematics / Statistics (essential for ACET & actuarial papers)'],
            entranceExams: ['ACET (Institute of Actuaries of India)'],
            professionalCertifications: ['Fellow of the Institute of Actuaries of India (FIAI)'],
            jobTitles: ['Actuary', 'Life/General Underwriter', 'Insurance Risk Analyst'],
            alternativeEligibleStreams: ['Science (PCM)', 'Humanities (with Math)'],
            studyDuration: '5+ years',
            sources: s(['IAI']),
          }),
        ],
      },
      {
        id: 'com-taxation',
        name: 'Taxation',
        careers: [
          c('tax-consultant', 'Direct, GST & International Tax Consultant', {
            relatedDegrees: ['B.Com / LL.B', 'CA / CMA'],
            jobTitles: ['Tax Consultant', 'Transfer Pricing Analyst', 'GST Specialist'],
            sources: s(['ICAI']),
          }),
        ],
      },
      {
        id: 'com-cs',
        name: 'Company Secretarial Practice',
        careers: [
          c('company-secretary', 'Company Secretary (CS) & Governance Officer', {
            relatedDegrees: ['ICSI Company Secretary Programme', 'B.Com / LL.B'],
            entranceExams: ['CSEET (ICSI)'],
            professionalCertifications: ['Associate / Fellow Member of ICSI'],
            jobTitles: ['Company Secretary', 'Corporate Governance Officer', 'SEBI Compliance Lead'],
            alternativeEligibleStreams: ['Science', 'Humanities / Arts'],
            sources: s(['ICSI']),
          }),
        ],
      },
      {
        id: 'com-corp-law',
        name: 'Corporate Law',
        careers: [
          c('corporate-lawyer-com', 'Corporate & M&A Lawyer', {
            relatedDegrees: ['BBA LL.B / B.Com LL.B (5 years)', 'Any degree + 3-Year LL.B'],
            entranceExams: ['CLAT', 'AILET', 'AIBE'],
            professionalCertifications: ['Bar Council of India Enrollment'],
            jobTitles: ['Corporate Lawyer', 'M&A Counsel', 'In-House General Counsel'],
            sources: s(['BCI', 'CLAT']),
          }),
        ],
      },
      {
        id: 'com-supply-chain',
        name: 'Supply Chain Management',
        careers: [
          c('supply-chain-manager', 'Supply Chain & Procurement Manager', {
            relatedDegrees: ['BBA / B.Com / B.Tech Industrial Engineering', 'MBA Operations / Supply Chain'],
            jobTitles: ['Supply Chain Analyst', 'Logistics Manager', 'Procurement Specialist'],
            alternativeEligibleStreams: ['Science', 'Humanities / Arts'],
          }),
        ],
      },
      {
        id: 'com-intl-biz',
        name: 'International Business',
        careers: [
          c('intl-trade-manager', 'International Trade & Export-Import Manager', {
            relatedDegrees: ['BBA International Business', 'MBA International Business (IIFT)'],
            jobTitles: ['International Business Manager', 'Trade Compliance Analyst', 'Global Expansion Lead'],
          }),
        ],
      },
      {
        id: 'com-fintech',
        name: 'Fintech',
        careers: [
          c('fintech-product-specialist', 'Fintech Product & Payments Specialist', {
            relatedDegrees: ['B.Com / BBA / B.Tech CS', 'MBA / Fintech Certifications'],
            specialisations: ['UPI & Digital Payments', 'Lending Tech & Credit Risk', 'RegTech & Blockchain Compliance'],
            jobTitles: ['Payments Specialist', 'Fintech Product Manager', 'Financial Data Analyst'],
            alternativeEligibleStreams: ['Science (CS/Math)', 'Humanities (Economics)'],
            alternativePathways: [{ title: 'Commerce Finance to Fintech', fromStreams: ['Commerce'], steps: ['Complete B.Com / BBA Finance', 'Learn SQL, APIs, and payments architecture (NPCI/UPI)'], additionalQualifications: ['Product/Data analytics skills'] }],
          }),
        ],
      },
      {
        id: 'com-ecommerce',
        name: 'E-commerce',
        careers: [
          c('ecommerce-category-manager', 'E-Commerce Category & Marketplace Manager', {
            relatedDegrees: ['BBA / B.Com', 'MBA'],
            jobTitles: ['Category Manager', 'E-Commerce Operations Lead', 'D2C Growth Manager'],
          }),
        ],
      },
      {
        id: 'com-hospitality',
        name: 'Hospitality Management',
        careers: [
          c('hospitality-manager', 'Hotel, Culinary & Event Operations Manager', {
            relatedDegrees: ['B.Sc. Hospitality & Hotel Administration', 'BBA Hospitality'],
            entranceExams: ['NCHMCT JEE (NTA)'],
            jobTitles: ['Hotel General Manager', 'Executive Chef', 'Event Director'],
            alternativeEligibleStreams: ['Humanities / Arts', 'Science'],
            sources: s(['NTA', 'NCS']),
          }),
        ],
      },
      {
        id: 'com-real-estate',
        name: 'Real Estate',
        careers: [
          c('real-estate-analyst', 'Real Estate Investment & Valuation Analyst', {
            relatedDegrees: ['B.Com / BBA / B.Arch / Civil Engineering', 'MBA Real Estate & Urban Infrastructure'],
            jobTitles: ['Real Estate Analyst', 'REIT Portfolio Analyst', 'Property Development Manager'],
          }),
        ],
      },
      {
        id: 'com-fin-research',
        name: 'Financial Research',
        careers: [
          c('equity-research-analyst', 'Equity & Credit Research Analyst', {
            relatedDegrees: ['B.Com / Economics / Engineering', 'CFA Charter / MBA Finance'],
            professionalCertifications: ['SEBI Research Analyst (NISM Series XV) certification in India', 'CFA'],
            jobTitles: ['Equity Research Analyst', 'Fixed Income Research Analyst', 'ESG Research Analyst'],
            sources: s(['CFA', 'NCS']),
          }),
        ],
      },
    ],
  },

  {
    id: 'science',
    name: 'Science',
    description: '28 pathways explicitly structured by Class 12 subject combinations: PCM, PCB, PCMB, and Interdisciplinary Science.',
    branches: [
      // PCM BRANCHES
      {
        id: 'sci-pcm',
        name: 'PCM (Physics, Chemistry, Mathematics)',
        careers: [
          c('physicist', 'Physicist (Theoretical, Quantum, Nuclear, Astrophysics)', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Sc. / B.S. Physics', 'Integrated M.Sc. (IISER/NISER)', 'Ph.D.'],
            specialisations: ['Theoretical Physics', 'Astrophysics', 'Quantum Physics', 'Nuclear & Particle Physics', 'Condensed Matter'],
            jobTitles: ['Theoretical Physicist', 'Astrophysicist', 'Quantum Computing Scientist', 'Scientific Officer'],
            entranceExams: ['IISER IAT', 'NEST', 'CUET-UG', 'IIT JAM', 'JEST / GATE'],
            sources: s(['UGC', 'NTA']),
          }),
          c('mathematician-statistician', 'Mathematician & Statistician', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Stat / B.Math (ISI)', 'B.Sc. Mathematics / Statistics', 'M.Stat / M.Sc.'],
            specialisations: ['Pure & Applied Mathematics', 'Probability & Statistics', 'Operations Research'],
            jobTitles: ['Statistician', 'Applied Mathematician', 'Operations Research Analyst'],
            entranceExams: ['ISI Admission Test', 'CMI Entrance', 'CUET-UG', 'IIT JAM'],
            alternativeEligibleStreams: ['Commerce (with Mathematics)', 'Humanities (with Mathematics)'],
            sources: s(['UGC', 'NTA']),
          }),
          c('software-systems-engineer', 'Computer Scientist & Software Engineer', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Tech / B.E. Computer Science', 'BCA + MCA', 'B.Sc. CS'],
            specialisations: ['Software Engineering', 'Systems & Compilers', 'Cloud Architecture', 'Cybersecurity'],
            jobTitles: ['Software Engineer', 'Systems Engineer', 'Compiler Engineer', 'Cybersecurity Engineer'],
            alternativeEligibleStreams: ['Commerce / Humanities (eligible for BCA, B.Sc. IT, and portfolio-driven software roles)'],
            sources: s(['AICTE', 'NTA']),
          }),
          c('ai-ml-robotics-engineer', 'AI, Machine Learning & Robotics Engineer', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Tech AI & Data Science / CS / Mechatronics', 'M.Tech / M.S.'],
            specialisations: ['Machine Learning', 'NLP & LLMs', 'Computer Vision', 'Autonomous Robotics'],
            jobTitles: ['Machine Learning Engineer', 'AI Researcher', 'NLP Engineer', 'Robotics Engineer'],
            sources: s(['AICTE', 'NTA']),
          }),
          c('data-scientist-eng', 'Data Scientist & Data Engineer', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Tech / B.S. Data Science (e.g. IIT Madras BS)', 'B.Sc. Statistics / CS'],
            jobTitles: ['Data Scientist', 'Data Engineer', 'Data Architect', 'MLOps Engineer'],
            alternativeEligibleStreams: ['Commerce (with Math/Stats)', 'Humanities (with Math/Economics)'],
            sources: s(['AICTE', 'UGC']),
          }),
          c('core-engineer', 'Core Engineer (Mechanical, Electrical, Civil, Electronics)', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Tech / B.E. in Mechanical, Electrical, Civil, ECE, Chemical, Materials'],
            specialisations: ['VLSI & Semiconductors', 'Power Systems', 'Structural & Transportation', 'Automotive & Manufacturing'],
            jobTitles: ['VLSI Engineer', 'Structural Engineer', 'Power Systems Engineer', 'Automotive Engineer'],
            entranceExams: ['JEE Main / Advanced', 'BITSAT', 'GATE'],
            sources: s(['AICTE', 'NTA']),
          }),
          c('aerospace-engineer-sci', 'Aerospace & Avionics Engineer', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Tech Aerospace Engineering', 'M.Tech Propulsion / Avionics'],
            entranceExams: ['JEE Advanced (IIST / IITs)', 'GATE'],
            jobTitles: ['Aerospace Engineer', 'Propulsion Scientist', 'ISRO / DRDO Engineer'],
            sources: s(['AICTE', 'NTA']),
          }),
          c('architect-sci', 'Architect (B.Arch)', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Arch (5 years)', 'M.Arch'],
            entranceExams: ['NATA', 'JEE Main Paper 2'],
            professionalCertifications: ['Council of Architecture (COA) Registration'],
            jobTitles: ['Architect', 'Sustainable Building Designer', 'Urban Designer'],
            studyDuration: '5+ years',
            sources: s(['COA', 'NTA']),
          }),
          c('commercial-pilot', 'Commercial Pilot & Air Traffic Controller', {
            subjectCombination: 'PCM',
            requiredSubjects: ['Physics and Mathematics in Class 12 (mandatory for DGCA CPL)'],
            relatedDegrees: ['DGCA Commercial Pilot License (CPL)', 'B.Sc. Aviation'],
            entranceExams: ['DGCA Ground Exams & Class 1 Medical', 'AAI ATC Exam (for Air Traffic Control)'],
            professionalCertifications: ['DGCA Commercial Pilot License (CPL)'],
            jobTitles: ['Commercial Pilot', 'Air Traffic Controller', 'Aircraft Maintenance Engineer (AME)'],
            sources: s(['DGCA']),
          }),
          c('maritime-officer', 'Merchant Navy Officer & Marine Engineer', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Sc. Nautical Science', 'B.Tech Marine Engineering', 'Naval Architecture'],
            entranceExams: ['IMU CET (Indian Maritime University)'],
            professionalCertifications: ['DG Shipping Competency Certificates (CoC)'],
            jobTitles: ['Merchant Navy Deck Officer', 'Marine Engineer', 'Naval Architect'],
            sources: s(['DGSHIP']),
          }),
          c('defence-officer-sci', 'Defence Officer & Defence R&D Scientist', {
            subjectCombination: 'PCM',
            relatedDegrees: ['NDA (B.Tech / B.Sc.)', 'B.Tech / M.Tech (for DRDO / Technical Entry)'],
            entranceExams: ['UPSC NDA & NA', 'UPSC CDS', 'AFCAT', 'GATE (for DRDO)'],
            jobTitles: ['Army / Navy / Air Force Officer', 'DRDO Scientist'],
            salaryInfo: {
              india: '7th CPC Defence Pay Matrix Level 10 (Lieutenant ₹56,100 basic/month + MSP ₹15,500 & allowances)',
              international: 'Not applicable (National Armed Forces)',
              status: 'verified',
              note: 'Official Government of India 7th CPC Armed Forces Pay Matrix.',
            },
            sources: s(['UPSC']),
          }),
          c('earth-scientist', 'Earth & Atmospheric Scientist', {
            subjectCombination: 'PCM',
            relatedDegrees: ['B.Sc. / Integrated M.Sc. Geology, Geophysics, Meteorology, Oceanography'],
            jobTitles: ['Geologist', 'Geophysicist', 'Meteorologist', 'Oceanographer'],
            entranceExams: ['CUET', 'JEE Advanced', 'UPSC Combined Geo-Scientist Exam'],
            sources: s(['UPSC', 'UGC']),
          }),
        ],
      },

      // PCB BRANCHES
      {
        id: 'sci-pcb',
        name: 'PCB (Physics, Chemistry, Biology)',
        careers: [
          c('medical-doctor', 'Medical Doctor (MBBS / MD / MS Specialist)', {
            subjectCombination: 'PCB',
            requiredSubjects: ['Physics, Chemistry, Biology/Biotechnology in Class 12 (NEET-UG mandatory)'],
            relatedDegrees: ['MBBS (5.5 years incl. internship)', 'MD / MS / DM / MCh'],
            specialisations: ['General Medicine', 'Cardiology', 'Neurology', 'Oncology', 'Orthopaedics', 'Radiology', 'Psychiatry'],
            jobTitles: ['General Physician', 'Cardiologist', 'Neurologist', 'Surgeon', 'Radiologist'],
            entranceExams: ['NEET-UG (NTA)', 'NEET-PG / INI-CET'],
            professionalCertifications: ['National Medical Commission (NMC) Registration'],
            studyDuration: '5+ years',
            sources: s(['NMC', 'NTA']),
          }),
          c('dentist', 'Dental Surgeon (BDS / MDS)', {
            subjectCombination: 'PCB',
            relatedDegrees: ['BDS (5 years)', 'MDS'],
            specialisations: ['Orthodontics', 'Oral & Maxillofacial Surgery', 'Periodontics', 'Prosthodontics'],
            jobTitles: ['General Dentist', 'Orthodontist', 'Oral Surgeon'],
            entranceExams: ['NEET-UG', 'NEET-MDS'],
            professionalCertifications: ['Dental Council of India (DCI) State Registration'],
            studyDuration: '5+ years',
            sources: s(['DCI', 'NTA']),
          }),
          c('veterinary-doctor', 'Veterinary Doctor & Surgeon (B.V.Sc.)', {
            subjectCombination: 'PCB',
            relatedDegrees: ['B.V.Sc. & A.H. (5.5 years)', 'M.V.Sc.'],
            entranceExams: ['NEET-UG (VCI 15% All India Quota)', 'State Veterinary Entrances'],
            professionalCertifications: ['Veterinary Council of India (VCI) Registration'],
            jobTitles: ['Veterinary Doctor', 'Veterinary Surgeon', 'Animal Nutritionist'],
            studyDuration: '5+ years',
            sources: s(['VCI', 'NTA']),
          }),
          c('nurse-midwife', 'Registered Nurse & Nurse Practitioner', {
            subjectCombination: 'PCB',
            relatedDegrees: ['B.Sc. Nursing (4 years)', 'M.Sc. Nursing'],
            entranceExams: ['NEET-UG / AIIMS B.Sc. Nursing / State Nursing Entrances'],
            professionalCertifications: ['Indian Nursing Council (INC) / State Nursing Council Registration'],
            jobTitles: ['Registered Nurse', 'Critical Care Nurse', 'Nurse Educator'],
            sources: s(['INC']),
          }),
          c('pharmacist-pharma-sci', 'Pharmacist & Pharmaceutical Scientist', {
            subjectCombination: 'PCB',
            alternativeEligibleStreams: ['Science (PCM is also eligible for B.Pharm under PCI rules)'],
            relatedDegrees: ['B.Pharm (4 years)', 'Pharm.D (6 years)', 'M.Pharm'],
            entranceExams: ['State Pharmacy CETs', 'CUET', 'GPAT (Postgrad)'],
            professionalCertifications: ['Pharmacy Council of India (PCI) Registration (for clinical/retail pharmacy)'],
            jobTitles: ['Clinical Pharmacist', 'Pharmaceutical Scientist', 'Pharmacovigilance Specialist'],
            sources: s(['PCI', 'NTA']),
          }),
          c('allied-health-specialist', 'Allied Healthcare Specialist (Physio, Optometry, Diagnostics)', {
            subjectCombination: 'PCB',
            relatedDegrees: ['BPT (Physiotherapy)', 'BOT (Occupational Therapy)', 'B.Optom', 'B.Sc. MLT / Radiography'],
            jobTitles: ['Physiotherapist', 'Occupational Therapist', 'Speech Therapist', 'Optometrist', 'Medical Lab Scientist'],
            sources: s(['NMC', 'UGC']),
          }),
          c('biologist-life-scientist', 'Biologist (Genetics, Microbiology, Zoology, Botany)', {
            subjectCombination: 'PCB',
            relatedDegrees: ['B.Sc. / Integrated M.Sc. Life Sciences, Genetics, Microbiology, Biochemistry'],
            jobTitles: ['Geneticist', 'Microbiologist', 'Immunologist', 'Molecular Biologist'],
            entranceExams: ['CUET-UG', 'IISER IAT', 'IIT JAM', 'GAT-B'],
            sources: s(['UGC', 'NTA']),
          }),
          c('agricultural-scientist', 'Agricultural Scientist & Agronomist', {
            subjectCombination: 'PCB',
            alternativeEligibleStreams: ['Science (PCM / Agriculture in Class 12 also eligible for B.Sc. Agriculture)'],
            relatedDegrees: ['B.Sc. (Hons) Agriculture', 'M.Sc. Agronomy / Plant Breeding'],
            entranceExams: ['ICAR AIEEA (via CUET-ICAR)'],
            jobTitles: ['Agronomist', 'Agricultural Scientist', 'Soil & Crop Specialist'],
            sources: s(['ICAR', 'NTA']),
          }),
          c('food-technologist', 'Food Technologist & Quality Scientist', {
            subjectCombination: 'PCB',
            alternativeEligibleStreams: ['Science (PCM also eligible for B.Tech Food Technology)'],
            relatedDegrees: ['B.Tech / B.Sc. Food Technology'],
            jobTitles: ['Food Technologist', 'FSSAI Quality Analyst', 'Nutrition R&D Specialist'],
            sources: s(['ICAR', 'AICTE']),
          }),
        ],
      },

      // PCMB & INTERDISCIPLINARY SCIENCE
      {
        id: 'sci-pcmb',
        name: 'PCMB & Interdisciplinary Science',
        careers: [
          c('biotechnologist-biomed', 'Biotechnologist & Biomedical Engineer', {
            subjectCombination: 'PCMB',
            requiredSubjects: ['Physics, Chemistry, Biology and/or Mathematics'],
            relatedDegrees: ['B.Tech Biotechnology / Biomedical Engineering', 'B.Sc. Biotechnology', 'M.Sc. / Ph.D.'],
            jobTitles: ['Biotechnologist', 'Biomedical Engineer', 'Bioinformatics Scientist'],
            entranceExams: ['JEE Main', 'VITEEE', 'GAT-B', 'CUET'],
            sources: s(['AICTE', 'UGC']),
          }),
          c('chemistry-rd-scientist', 'Chemist (Organic, Medicinal, Computational)', {
            subjectCombination: 'PCMB',
            relatedDegrees: ['B.Sc. Chemistry', 'Integrated M.Sc. Chemistry', 'M.Sc. / Ph.D.'],
            specialisations: ['Medicinal Chemistry', 'Computational Chemistry', 'Analytical & Organic Chemistry'],
            jobTitles: ['Medicinal Chemist', 'Analytical Chemist', 'Computational Chemist'],
            sources: s(['UGC', 'NTA']),
          }),
          c('forensic-scientist', 'Forensic Scientist & Crime Lab Analyst', {
            subjectCombination: 'PCMB',
            relatedDegrees: ['B.Sc. Forensic Science', 'M.Sc. Forensic Science'],
            specialisations: ['DNA & Serology', 'Forensic Toxicology', 'Digital Forensics'],
            jobTitles: ['Forensic Scientist', 'Toxicology Analyst', 'Digital Forensics Investigator'],
            entranceExams: ['CUET', 'NFSU Entrance Exam'],
            sources: s(['UGC', 'NCS']),
          }),
          c('environmental-scientist-sci', 'Environmental & Climate Scientist', {
            subjectCombination: 'PCMB',
            relatedDegrees: ['B.Sc. / B.Tech Environmental Science & Engineering', 'M.Sc. Climate Science'],
            jobTitles: ['Environmental Scientist', 'Climate Scientist', 'ESG Sustainability Scientist'],
            alternativeEligibleStreams: ['Commerce / Humanities (for ESG & Sustainability Policy roles)'],
            sources: s(['UGC', 'AICTE']),
          }),
          c('rd-scientist-professor', 'Research Scientist & University Professor', {
            subjectCombination: 'PCMB',
            relatedDegrees: ['B.S. / Integrated M.Sc. (IISc/IISER/NISER)', 'Ph.D.', 'Postdoctoral Fellowship'],
            entranceExams: ['IISER IAT', 'NEST', 'CSIR-UGC NET', 'GATE'],
            jobTitles: ['Research Scientist', 'Scientific Officer', 'Research Associate', 'Professor'],
            studyDuration: '5+ years',
            sources: s(['UGC', 'NTA']),
          }),
        ],
      },
    ],
  },
];

// Explicit Interdisciplinary Cross-Stream Pathways (Requirement 3)
export const INTERDISCIPLINARY_PATHWAYS = [
  {
    id: 'inter-math-quant',
    title: 'Science → Mathematics → Statistics → Finance → Quantitative Research',
    steps: ['Science (PCM)', 'Mathematics & Statistics', 'Stochastic Modelling & Programming', 'Quantitative Finance'],
    targetCareerId: 'quant-researcher-com',
    explanation: 'Strong mathematical and statistical training from Science transfers directly into algorithmic trading and quantitative finance.',
    additionalQualifications: ['Probability, Linear Algebra, Python/C++, optional M.Sc. Quant Finance or CQF'],
  },
  {
    id: 'inter-econ-data',
    title: 'Commerce → Economics → Data Analysis → Economic Research',
    steps: ['Commerce', 'Economics & Econometrics', 'SQL / Python / Stata', 'Economic Research'],
    targetCareerId: 'economic-data-analyst',
    explanation: 'Commerce students with Economics and quantitative tools transition seamlessly into empirical economic and policy data science.',
    additionalQualifications: ['Class 12 Mathematics recommended; Econometrics & statistical programming'],
  },
  {
    id: 'inter-psych-hci',
    title: 'Humanities → Psychology → Cognitive Science → Human-Computer Interaction',
    steps: ['Humanities (Psychology)', 'Cognitive Science', 'UX Research & Prototyping', 'HCI Specialist'],
    targetCareerId: 'cognitive-hci-specialist',
    explanation: 'Understanding human perception and cognition makes Psychology graduates ideal for UX Research and Human-Computer Interaction.',
    additionalQualifications: ['M.Sc. Cognitive Science or M.Des / HCI portfolio'],
  },
  {
    id: 'inter-cs-techlaw',
    title: 'Science → Computer Science → Law → Technology Law',
    steps: ['Science (PCM)', 'B.Tech / B.Sc. Computer Science', '3-Year LL.B + AIBE', 'Technology & IP Law'],
    targetCareerId: 'tech-ip-lawyer',
    explanation: 'Engineers and CS graduates are uniquely equipped for patent law, AI regulation, and data-privacy legal practice.',
    additionalQualifications: ['3-Year LL.B + Bar Council AIBE (or Patent Agent Exam)'],
  },
  {
    id: 'inter-fin-fintech',
    title: 'Commerce → Finance → Computer Science → Fintech',
    steps: ['Commerce (Finance)', 'APIs, SQL & Digital Payments', 'Product & Risk Analytics', 'Fintech Specialist'],
    targetCareerId: 'fintech-product-specialist',
    explanation: 'Financial domain knowledge paired with technical product and data literacy powers modern digital payments and lending.',
    additionalQualifications: ['SQL, product analytics, and payment-rail fundamentals'],
  },
  {
    id: 'inter-pol-policy',
    title: 'Humanities → Political Science → Public Policy → Policy Research',
    steps: ['Humanities (Pol. Science)', 'MPP / Policy Fellowship', 'Empirical Evaluation', 'Policy Research'],
    targetCareerId: 'policy-researcher',
    explanation: 'Political Science graduates combine institutional understanding with policy analysis to shape governance and legislation.',
    additionalQualifications: ['Master of Public Policy (MPP) or LAMP Fellowship'],
  },
  {
    id: 'inter-bio-pharma',
    title: 'Science → Biology → Biotechnology → Pharmaceutical Research',
    steps: ['Science (PCB/PCMB)', 'Biology & Genetics', 'Bioprocessing & Drug Discovery', 'Pharma Research'],
    targetCareerId: 'biotechnologist-biomed',
    explanation: 'Life-science foundations lead directly into biologics, vaccine development, and translational pharmaceutical R&D.',
    additionalQualifications: ['B.Tech/M.Sc. Biotechnology or M.Pharm'],
  },
];

// Hydrate every career record with all 22 required fields
export function hydrateAllCareers() {
  const list = [];
  for (const streamNode of RAW_ACADEMIC_TREE) {
    const defaults = STREAM_DEFAULTS[streamNode.name];
    for (const branch of streamNode.branches) {
      for (const raw of branch.careers) {
        const record = {
          id: raw.id,
          name: raw.name,
          parentCategory: branch.name,
          parentBranchId: branch.id,
          stream: streamNode.name,
          streamId: streamNode.id,
          subjectCombination: raw.subjectCombination || defaults.subjectCombination,
          requiredSubjects: raw.requiredSubjects || defaults.requiredSubjects,
          alternativeEligibleStreams: raw.alternativeEligibleStreams || defaults.alternativeEligibleStreams,
          relatedDegrees: raw.relatedDegrees || [`Bachelor’s in ${branch.name}`],
          specialisations: raw.specialisations || [`Applied ${raw.name}`, `${branch.name} Research`, `Advisory in ${branch.name}`],
          jobTitles: raw.jobTitles || [raw.name],
          requiredQualifications: raw.requiredQualifications || [
            `Class 12 (${raw.subjectCombination || defaults.subjectCombination}) + ${ (raw.relatedDegrees && raw.relatedDegrees[0]) || 'Recognised Bachelor’s Degree' }`,
          ],
          entranceExams: raw.entranceExams || defaults.entranceExams,
          professionalCertifications: raw.professionalCertifications || ['No mandatory statutory license; domain certifications optional'],
          skillsRequired: raw.skillsRequired || [`${branch.name} Foundations`, 'Analytical Reasoning', 'Research & Documentation', 'Communication'],
          careerProgression: raw.careerProgression || ['Entry-Level Associate / Trainee', 'Specialist / Practitioner', 'Senior Lead / Manager', 'Director / Principal'],
          industries: raw.industries || defaults.industries,
          salaryInfo: raw.salaryInfo || defaults.salaryInfo,
          employmentOutlook: raw.employmentOutlook || defaults.employmentOutlook,
          relatedCareers: raw.relatedCareers || [],
          alternativePathways: raw.alternativePathways || [
            {
              title: `Cross-stream entry into ${raw.name}`,
              fromStreams: (raw.alternativeEligibleStreams || defaults.alternativeEligibleStreams).slice(0, 2),
              steps: ['Meet baseline graduation eligibility', 'Complete bridge coursework or postgraduate conversion degree'],
              additionalQualifications: ['Verify specific university subject prerequisites'],
            },
          ],
          sources: raw.sources || defaults.sources,
          lastVerified: raw.lastVerified || LAST_VERIFIED_DATE,
          verificationStatus: raw.verificationStatus || 'verified',
          qualificationLevel: raw.qualificationLevel || defaults.qualificationLevel,
          degreeType: raw.degreeType || defaults.degreeType,
          studyDuration: raw.studyDuration || defaults.studyDuration,
          careerLevel: raw.careerLevel || defaults.careerLevel,
          traits: { ...defaults.traits, ...(raw.traits || {}) },
        };
        list.push(record);
      }
    }
  }

  // Link sibling careers within the same branch if relatedCareers is empty
  const byBranch = new Map();
  for (const c of list) {
    if (!byBranch.has(c.parentBranchId)) byBranch.set(c.parentBranchId, []);
    byBranch.get(c.parentBranchId).push(c.id);
  }
  for (const c of list) {
    if (c.relatedCareers.length === 0) {
      const siblings = (byBranch.get(c.parentBranchId) || []).filter((id) => id !== c.id);
      c.relatedCareers = siblings.slice(0, 4);
    }
  }

  return list;
}
