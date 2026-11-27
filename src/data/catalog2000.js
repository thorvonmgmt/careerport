import { OFFICIAL_SOURCES, LAST_VERIFIED_DATE } from './sources.js';

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Each domain group has curated subcategories and real, distinct occupations/specialisations.
// This scales cleanly beyond 2,000 distinct records without duplicating minor wording variations.
const DOMAIN_CATALOG_DATA = [
  {
    fieldId: 'medicine-healthcare',
    streams: ['Science'],
    scienceCombo: 'PCB',
    subjects: ['Physics, Chemistry, Biology (PCB) + NEET-UG'],
    degrees: ['MBBS / MD / MS', 'BDS / MDS', 'BPT / B.Sc. Allied Health', 'B.Pharm / B.Sc. Nursing'],
    exams: ['NEET-UG', 'NEET-PG / INI-CET', 'GPAT'],
    sources: ['NMC', 'DCI', 'PCI', 'INC', 'VCI'],
    licensing: 'Statutory clinical registration (NMC / DCI / PCI / INC / VCI / RCI) required for practice.',
    groups: [
      {
        sub: 'Clinical Medicine & Surgery',
        roles: [
          'General Physician', 'Family Medicine Physician', 'Internal Medicine Specialist', 'Cardiologist',
          'Interventional Cardiologist', 'Paediatric Cardiologist', 'Electrophysiologist', 'Neurologist',
          'Neurosurgeon', 'Epileptologist', 'Stroke Specialist', 'Dermatologist', 'Dermatopathologist',
          'Cosmetic Dermatologist', 'Oncologist', 'Medical Oncologist', 'Surgical Oncologist',
          'Radiation Oncologist', 'Haemato-Oncologist', 'Orthopaedic Surgeon', 'Spine Surgeon',
          'Joint Replacement Surgeon', 'Sports Orthopaedic Surgeon', 'Paediatric Orthopaedic Surgeon',
          'Psychiatrist', 'Child & Adolescent Psychiatrist', 'Addiction Psychiatrist', 'Forensic Psychiatrist',
          'Geriatric Psychiatrist', 'Radiologist', 'Interventional Radiologist', 'Neuroradiologist',
          'Musculoskeletal Radiologist', 'Anaesthesiologist', 'Cardiac Anaesthesiologist', 'Neuro-Anaesthesiologist',
          'Pain Medicine Specialist', 'Critical Care Intensivist', 'Emergency Medicine Physician',
          'Trauma Surgeon', 'General Surgeon', 'Laparoscopic Surgeon', 'Gastrointestinal Surgeon',
          'Hepatobiliary Surgeon', 'Colorectal Surgeon', 'Bariatric Surgeon', 'Cardiothoracic Surgeon',
          'Vascular Surgeon', 'Plastic & Reconstructive Surgeon', 'Microsurgeon', 'Urologist',
          'Andrologist', 'Nephrologist', 'Transplant Nephrologist', 'Gastroenterologist', 'Hepatologist',
          'Pulmonologist', 'Sleep Medicine Specialist', 'Endocrinologist', 'Diabetologist',
          'Rheumatologist', 'Haematologist', 'Infectious Disease Specialist', 'Immunologist (Clinical)',
          'Allergist', 'Paediatrician', 'Neonatologist', 'Paediatric Intensivist',
          'Obstetrician & Gynaecologist', 'Maternal-Fetal Medicine Specialist', 'Reproductive Endocrinologist (IVF)',
          'Ophthalmologist', 'Vitreoretinal Surgeon', 'Cornea & Refractive Surgeon', 'Glaucoma Specialist',
          'ENT Surgeon (Otorhinolaryngologist)', 'Head & Neck Onco-Surgeon', 'Geriatrician',
          'Palliative Care Physician', 'Nuclear Medicine Physician', 'Sports Medicine Physician',
          'Aerospace Medicine Physician', 'Occupational Health Physician', 'Preventive & Social Medicine Doctor',
          'Tropical Medicine Specialist', 'Ayurvedic Physician (BAMS)', 'Homoeopathic Physician (BHMS)',
          'Unani Physician (BUMS)', 'Siddha Physician (BSMS)', 'Naturopathy & Yoga Physician (BNYS)',
        ],
      },
      {
        sub: 'Dentistry',
        roles: [
          'Orthodontist', 'Oral & Maxillofacial Surgeon', 'Periodontist', 'Prosthodontist',
          'Endodontist', 'Paediatric Dentist (Pedodontist)', 'Oral Pathologist', 'Oral Medicine & Radiologist',
          'Public Health Dentist', 'Cosmetic & Aesthetic Dentist', 'Implantologist',
        ],
      },
      {
        sub: 'Allied Healthcare & Diagnostics',
        roles: [
          'Physiotherapist', 'Neuro-Physiotherapist', 'Cardiopulmonary Physiotherapist', 'Paediatric Physiotherapist',
          'Occupational Therapist', 'Hand Therapist', 'Speech-Language Pathologist', 'Audiologist',
          'Optometrist', 'Orthoptist', 'Contact Lens Specialist', 'Medical Laboratory Technologist',
          'Histotechnologist', 'Cytotechnologist', 'Phlebotomist', 'Radiographer',
          'CT & MRI Technologist', 'Diagnostic Medical Sonographer', 'Echocardiographer', 'Perfusionist',
          'Dialysis Technologist', 'Respiratory Therapist', 'Operation Theatre Technologist', 'Emergency Medical Technician (EMT)',
          'Paramedic', 'Prosthetist & Orthotist', 'Clinical Genetic Counsellor', 'Embryologist',
          'Clinical Pathologist', 'Forensic Pathologist', 'Medical Microbiologist', 'Biochemist (Clinical)',
          'Medical Physicist', 'Radiation Safety Officer (Medical)', 'Sleep Technologist', 'Neurodiagnostic Technologist',
          'Dietitian & Clinical Nutritionist', 'Renal Dietitian', 'Oncology Nutritionist', 'Diabetes Educator',
        ],
      },
      {
        sub: 'Pharmacy & Nursing',
        roles: [
          'Community Pharmacist', 'Hospital Clinical Pharmacist', 'Oncology Pharmacist', 'Nuclear Pharmacist',
          'Pharmacovigilance Specialist', 'Regulatory Affairs Specialist (Pharma)', 'Clinical Trial Coordinator', 'Clinical Research Associate (CRA)',
          'Medical Science Liaison (MSL)', 'Medical Writer (Pharma)', 'Formulation Scientist', 'Analytical R&D Pharmacist',
          'Critical Care Nurse', 'Neonatal ICU Nurse', 'Oncology Nurse', 'Paediatric Nurse',
          'Psychiatric & Mental Health Nurse', 'Nurse Midwife', 'Nurse Anaesthetist', 'Infection Control Nurse',
          'Nurse Educator', 'Community Health Nurse', 'Flight & Transport Nurse', 'Surgical Scrub Nurse',
        ],
      },
      {
        sub: 'Healthcare Management & Veterinary',
        roles: [
          'Hospital Administrator', 'Healthcare Operations Manager', 'Healthcare Quality & NABH Lead', 'Health Informatics Specialist',
          'Medical Coding & Billing Specialist', 'Health Insurance Medical Reviewer', 'Epidemiologist', 'Biostatistician (Health)',
          'Public Health Specialist', 'Global Health Program Manager', 'Hospital Infection Preventionist', 'Patient Experience Lead',
          'Veterinary Doctor (Companion Animals)', 'Veterinary Surgeon', 'Equine Veterinarian', 'Wildlife Veterinarian',
          'Livestock & Dairy Veterinarian', 'Poultry Veterinarian', 'Veterinary Pathologist', 'Animal Nutritionist',
          'Veterinary Pharmacologist', 'Aquaculture Veterinarian',
        ],
      },
    ],
  },
  {
    fieldId: 'engineering',
    streams: ['Science'],
    scienceCombo: 'PCM',
    subjects: ['Physics, Chemistry, Mathematics (PCM)'],
    degrees: ['B.Tech / B.E.', 'M.Tech / M.S.'],
    exams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'GATE'],
    sources: ['AICTE', 'NTA'],
    groups: [
      {
        sub: 'Mechanical & Aerospace',
        roles: [
          'Mechanical Design Engineer', 'Automotive Powertrain Engineer', 'EV Battery Thermal Engineer', 'EV Chassis & Suspension Engineer',
          'Vehicle Dynamics Engineer', 'NVH (Noise Vibration Harshness) Engineer', 'Crashworthiness & Safety Engineer', 'Aerospace Propulsion Engineer',
          'Aerodynamics Engineer', 'Avionics Systems Engineer', 'Flight Test Engineer', 'Satellite Systems Engineer',
          'Spacecraft Thermal Engineer', 'Launch Vehicle Structures Engineer', 'Unmanned Aerial Systems (UAS) Engineer', 'Turbomachinery Engineer',
          'HVAC Systems Engineer', 'Cryogenics Engineer', 'Piping & Pressure Vessel Engineer', 'Tribology Engineer',
          'Additive Manufacturing (3D Printing) Engineer', 'CNC & Tooling Engineer', 'Lean Manufacturing Engineer', 'Quality & Six Sigma Engineer',
          'Reliability & Maintenance Engineer', 'Mechatronics Engineer', 'Industrial Automation Engineer', 'Fluid Mechanics Engineer',
          'Acoustic Engineer', 'Packaging Machinery Engineer', 'Railway Rolling Stock Engineer', 'Fire Protection Engineer',
        ],
      },
      {
        sub: 'Electrical & Electronics (VLSI)',
        roles: [
          'VLSI RTL Design Engineer', 'ASIC Verification Engineer', 'Physical Design (PD) Engineer', 'Analog & Mixed-Signal IC Designer',
          'RF & Microwave Engineer', 'Antenna Design Engineer', 'FPGA Engineer', 'Semiconductor Process Engineer',
          'Semiconductor Packaging Engineer', 'Yield & Failure Analysis Engineer', 'Embedded Firmware Engineer', 'IoT Hardware Engineer',
          'PCB Layout & Signal Integrity Engineer', 'Power Electronics Engineer', 'BMS (Battery Management) Engineer', 'Electric Motor Drive Engineer',
          'Power Systems & Grid Engineer', 'Substation Design Engineer', 'High-Voltage Engineer', 'Smart Grid & Microgrid Engineer',
          'Renewable Energy (Solar PV) Engineer', 'Wind Turbine Electrical Engineer', 'Protection & Relay Engineer', 'Control Systems Engineer',
          'Instrumentation & PLC Engineer', 'SCADA Systems Engineer', 'Biomedical Instrumentation Engineer', 'Photonics & Laser Engineer',
          'Optical Fibre Network Engineer', 'Telecom 5G/6G RF Engineer', 'Display Technology Engineer', 'Audio Hardware Engineer',
        ],
      },
      {
        sub: 'Civil & Infrastructure',
        roles: [
          'Structural Engineer (Buildings)', 'Bridge & Flyover Structural Engineer', 'Earthquake & Seismic Engineer', 'Offshore Structural Engineer',
          'Geotechnical & Foundation Engineer', 'Tunnel & Underground Engineer', 'Transportation & Highway Engineer', 'Traffic & Mobility Modeller',
          'Metro Rail & Transit Engineer', 'Airport Pavement Engineer', 'Port & Harbour Engineer', 'Coastal & Marine Structures Engineer',
          'Water Resources & Hydrology Engineer', 'Dam & Hydraulic Engineer', 'Wastewater Treatment Engineer', 'Solid Waste Engineering Specialist',
          'Construction Project Engineer', 'Quantity Surveyor (Civil)', 'BIM (Building Information Modelling) Engineer', 'Facade Engineering Specialist',
          'Smart City Infrastructure Engineer', 'Geomatics & Land Survey Engineer', 'Green Building (LEED/IGBC) Engineer',
        ],
      },
      {
        sub: 'Chemical, Biomedical & Materials',
        roles: [
          'Chemical Process Engineer', 'Petrochemical Refining Engineer', 'Polymer & Plastics Engineer', 'Catalysis Engineer',
          'Electrochemical & Hydrogen Engineer', 'Battery Cell Materials Engineer', 'Process Safety & HAZOP Engineer', 'Biochemical Engineer',
          'Bioprocess & Fermentation Engineer', 'Biomedical Device Engineer', 'Prosthetics & Biomechanics Engineer', 'Tissue Engineering Specialist',
          'Medical Imaging Hardware Engineer', 'Metallurgical Engineer', 'Corrosion & Coatings Engineer', 'Ceramic & Glass Engineer',
          'Nanomaterials Engineer', 'Composite Materials Engineer', 'Textile & Technical Fibre Engineer', 'Mining & Mineral Processing Engineer',
          'Petroleum Reservoir Engineer', 'Drilling & Completion Engineer', 'Marine Propulsion Engineer', 'Naval Architect',
          'Pulp & Paper Process Engineer', 'Paint & Specialty Chemicals Engineer', 'Nuclear Reactor Engineer',
        ],
      },
    ],
  },
  {
    fieldId: 'technology-computing',
    streams: ['Science', 'Commerce', 'Humanities / Arts', 'Vocational and Skill-Based'],
    scienceCombo: 'PCM (recommended for B.Tech)',
    subjects: ['Computer Science / Mathematics (or portfolio/BCA)'],
    degrees: ['B.Tech CS/IT', 'BCA + MCA', 'B.Sc. Computer Science'],
    exams: ['JEE Main', 'CUET-UG', 'NIMCET'],
    sources: ['AICTE', 'UGC'],
    groups: [
      {
        sub: 'Software & Systems Engineering',
        roles: [
          'Frontend Web Engineer', 'Backend Systems Engineer', 'Full-Stack Developer', 'iOS Mobile Engineer',
          'Android Mobile Engineer', 'Cross-Platform Mobile Developer (Flutter/RN)', 'Desktop Application Engineer', 'API & Microservices Architect',
          'Distributed Systems Engineer', 'Database Kernel Engineer', 'Storage Systems Engineer', 'Operating Systems / Kernel Engineer',
          'Compiler & Toolchain Engineer', 'Programming Language Designer', 'WebAssembly Engineer', 'Browser Engine Engineer',
          'Real-Time Graphics / Vulkan Engineer', 'Audio DSP Software Engineer', 'ERP (SAP/Oracle) Developer', 'Salesforce Platform Developer',
          'Low-Code / Automation Engineer', 'Embedded Linux Developer', 'Firmware Security Engineer', 'Developer Tools (DevTools) Engineer',
          'SDK & API Evangelist', 'QA Automation Engineer', 'Performance & Load Test Engineer', 'Accessibility (a11y) Engineer',
          'Internationalisation (i18n) Engineer', 'Blockchain Smart Contract Developer', 'Zero-Knowledge Cryptography Engineer', 'Protocol Engineer (Web3)',
        ],
      },
      {
        sub: 'Cloud, DevOps & Architecture',
        roles: [
          'Cloud Solutions Architect', 'DevOps Engineer', 'Site Reliability Engineer (SRE)', 'Platform Engineering Lead',
          'Kubernetes & Container Specialist', 'Infrastructure as Code (IaC) Engineer', 'Release & CI/CD Engineer', 'Network Architect',
          'SD-WAN & Cloud Networking Engineer', 'Observability & Telemetry Engineer', 'FinOps (Cloud Cost) Engineer', 'Enterprise Solutions Architect',
          'Database Administrator (DBA)', 'Mainframe Modernisation Engineer', 'Edge Computing Engineer', 'IT Service Management (ITSM) Lead',
          'Technical Support Engineer (Tier 3)', 'Customer Solutions Engineer',
        ],
      },
      {
        sub: 'Cybersecurity & Forensics',
        roles: [
          'SOC Analyst (Tier 1–3)', 'Incident Response Specialist', 'Threat Hunter', 'Malware Reverse Engineer',
          'Penetration Tester (Web/Network)', 'Red Team Operator', 'Cloud Security Engineer', 'Application Security (AppSec) Engineer',
          'DevSecOps Engineer', 'Identity & Access Management (IAM) Architect', 'Cryptography Engineer', 'Hardware & IoT Security Researcher',
          'OT / ICS (Industrial) Security Engineer', 'Vulnerability Researcher / Exploit Dev', 'Cyber Threat Intelligence Analyst', 'GRC (Governance, Risk & Compliance) Analyst',
          'Data Privacy & DPDP Engineer', 'Digital Forensics Examiner', 'Mobile Device Forensics Specialist', 'Chief Information Security Officer (CISO)',
        ],
      },
    ],
  },
  {
    fieldId: 'artificial-intelligence',
    streams: ['Science', 'Interdisciplinary'],
    scienceCombo: 'PCM',
    subjects: ['Mathematics, Statistics & Programming'],
    degrees: ['B.Tech AI / CS', 'B.S. Data Science', 'M.Tech / Ph.D. AI'],
    exams: ['JEE Main', 'JEE Advanced', 'GATE'],
    sources: ['AICTE', 'NTA'],
    groups: [
      {
        sub: 'Machine Learning & Deep Learning',
        roles: [
          'Machine Learning Engineer', 'Deep Learning Research Scientist', 'MLOps & Model Serving Engineer', 'Recommender Systems Engineer',
          'Search & Ranking ML Engineer', 'Fraud Detection ML Engineer', 'Ad-Tech Bidding ML Engineer', 'Time-Series Forecasting Engineer',
          'Reinforcement Learning Scientist', 'Synthetic Data Engineer', 'Edge AI / TinyML Engineer', 'Model Compression & Quantisation Engineer',
          'AutoML Platform Engineer', 'Federated Learning Engineer', 'Graph Neural Network Scientist', 'Causal ML Scientist',
        ],
      },
      {
        sub: 'NLP & Computer Vision',
        roles: [
          'Large Language Model (LLM) Engineer', 'NLP Research Scientist', 'Conversational AI / Voicebot Architect', 'Speech Recognition (ASR) Engineer',
          'Text-to-Speech (TTS) Synthesis Engineer', 'Machine Translation Engineer', 'RAG & Enterprise Search Engineer', 'Document AI & OCR Engineer',
          'Computer Vision Engineer', '3D Reconstruction & NeRF Engineer', 'Medical Imaging AI Scientist', 'Autonomous Driving Perception Engineer',
          'OCR & Document Understanding Specialist', 'Video Understanding & Tracking Engineer', 'Generative Image/Video AI Engineer', 'Multimodal AI Scientist',
        ],
      },
      {
        sub: 'AI Research & Robotics',
        roles: [
          'AI Alignment & Safety Researcher', 'AI Red-Teaming Specialist', 'AI Evaluation & Benchmarking Engineer', 'AI Hardware / Accelerator Architect',
          'Robotics Perception Engineer', 'SLAM & Navigation Engineer', 'Motion Planning & Control Scientist', 'Humanoid & Manipulation Engineer',
          'Swarm Robotics Engineer', 'Agricultural Robotics Engineer', 'Surgical Robotics Software Engineer', 'Cognitive Robotics Researcher',
        ],
      },
    ],
  },
  {
    fieldId: 'mathematics-statistics',
    streams: ['Science', 'Commerce', 'Interdisciplinary'],
    scienceCombo: 'PCM',
    subjects: ['Mathematics & Statistics'],
    degrees: ['B.Stat / B.Math (ISI)', 'B.Sc. Mathematics / Statistics', 'M.Stat / M.Sc.'],
    exams: ['ISI Admission Test', 'CMI Entrance', 'CUET-UG', 'IIT JAM'],
    sources: ['UGC', 'NTA', 'IAI'],
    groups: [
      {
        sub: 'Pure & Applied Mathematics',
        roles: [
          'Algebraic Geometer', 'Number Theorist', 'Topologist', 'Functional Analyst (Math)',
          'Differential Equations Modeller', 'Mathematical Physicist', 'Cryptographer (Mathematical)', 'Coding Theory Specialist',
          'Fluid Dynamics Modeller', 'Mathematical Biologist', 'Epidemiological Modeller', 'Combinatorics & Graph Theorist',
          'Numerical Analyst', 'Scientific Computing Specialist', 'Industrial Mathematician',
        ],
      },
      {
        sub: 'Statistics & Data Science',
        roles: [
          'Statistician (Official / Census)', 'Biostatistician', 'Clinical Trial Statistician', 'Survey Statistician',
          'Bayesian Statistician', 'Experimental Design (A/B) Scientist', 'Econometrician', 'Spatial Statistician',
          'Environmental Statistician', 'Sports Statistician', 'Psychometrician', 'Data Analyst',
          'Business Intelligence (BI) Engineer', 'Analytics Engineer (dbt)', 'Data Architect', 'Data Governance & Quality Lead',
        ],
      },
      {
        sub: 'Operations Research & Actuarial',
        roles: [
          'Operations Research Analyst', 'Supply Chain Optimisation Scientist', 'Airline Revenue & Crew Optimiser', 'Pricing & Dynamic Yield Scientist',
          'Simulation & Queuing Modeller', 'Life Insurance Actuary', 'Health Insurance Actuary', 'Property & Casualty Actuary',
          'Pensions & Retirement Actuary', 'Reinsurance Actuary', 'Enterprise Risk Actuary', 'Catastrophe Risk Modeller',
        ],
      },
    ],
  },
  {
    fieldId: 'finance-investment',
    streams: ['Commerce', 'Science', 'Interdisciplinary'],
    scienceCombo: 'PCM (if Science)',
    subjects: ['Mathematics, Economics, Accountancy'],
    degrees: ['B.Com (Hons)', 'BBA Finance', 'B.A./B.Sc. Economics', 'MBA Finance / CFA'],
    exams: ['CUET-UG', 'CAT', 'CFA Levels I–III', 'NISM'],
    sources: ['CFA', 'IAI', 'UGC', 'NCS'],
    groups: [
      {
        sub: 'Investment Banking & M&A',
        roles: [
          'Investment Banking Analyst', 'M&A Advisory Associate', 'Equity Capital Markets (ECM) Banker', 'Debt Capital Markets (DCM) Banker',
          'Leveraged Finance Analyst', 'Restructuring & Turnaround Banker', 'Infrastructure Project Finance Banker', 'Private Placement Specialist',
          'Boutique M&A Advisor', 'Valuation & Fairness Opinion Specialist',
        ],
      },
      {
        sub: 'Investment & Portfolio Management',
        roles: [
          'Equity Research Analyst', 'Buy-Side Equity Analyst', 'Sell-Side Sector Analyst', 'Fixed Income & Credit Analyst',
          'Sovereign Bond Strategist', 'High-Yield Credit Analyst', 'Mutual Fund Manager', 'Portfolio Manager (PMS)',
          'Wealth Manager / Private Banker', 'Family Office Investment Officer', 'Venture Capital (VC) Analyst', 'Private Equity (PE) Associate',
          'Growth Equity Investor', 'Angel Syndicate Lead', 'Real Assets & Infrastructure Investor', 'ESG & Impact Fund Analyst',
          'Fund of Funds Analyst', 'Endowment & Pension CIO',
        ],
      },
      {
        sub: 'Quantitative Finance & Trading',
        roles: [
          'Quantitative Researcher (Equities)', 'Quantitative Researcher (Macro/FX)', 'Quantitative Trader', 'High-Frequency Trading (HFT) Developer',
          'Derivatives Pricing Quant', 'Fixed Income Quant', 'Credit Risk Quant', 'Market Risk Analyst (VaR)',
          'Counterparty Credit Risk Analyst', 'Model Validation Quant', 'Options Market Maker', 'Commodities Trader',
          'FX & Interest Rate Trader', 'Proprietary Equity Trader', 'Algorithmic Execution Specialist',
        ],
      },
      {
        sub: 'Corporate Finance, Banking & Fintech',
        roles: [
          'FP&A (Financial Planning & Analysis) Analyst', 'Corporate Treasury Manager', 'Cash & Liquidity Manager', 'Working Capital Specialist',
          'Corporate Development (CorpDev) Manager', 'Investor Relations Officer', 'Commercial Credit Underwriter', 'Trade Finance Specialist',
          'Retail Branch Banking Manager', 'SME Lending Relationship Manager', 'Microfinance Operations Lead', 'Payment Systems (UPI/Cards) Specialist',
          'Cross-Border Remittance Specialist', 'Digital Lending Credit Risk Analyst', 'RegTech & AML Compliance Specialist', 'Financial Fraud Investigator',
          'InsurTech Product Analyst', 'Open Banking / Account Aggregator Specialist', 'Tokenisation & Digital Asset Analyst',
        ],
      },
    ],
  },
  {
    fieldId: 'accounting-taxation',
    streams: ['Commerce', 'Science', 'Humanities / Arts'],
    scienceCombo: 'Not required',
    subjects: ['Accountancy, Business Studies (or any Class 12 for CA/CS)'],
    degrees: ['ICAI CA', 'ICMAI CMA', 'ICSI CS', 'B.Com (Hons)'],
    exams: ['ICAI CA', 'CSEET', 'ICMAI CMA'],
    sources: ['ICAI', 'ICSI', 'ICMAI'],
    licensing: 'ICAI Certificate of Practice required for statutory audit; ICSI membership for CS statutory filings.',
    groups: [
      {
        sub: 'Chartered & Cost Accountancy',
        roles: [
          'Statutory Auditor', 'Internal Auditor', 'IT & Systems Auditor (CISA)', 'Cost & Management Accountant',
          'Financial Controller', 'Chief Accounting Officer', 'Ind AS / IFRS Reporting Specialist', 'ESG Assurance Auditor',
          'Insolvency & Bankruptcy Professional (IBBI)', 'Registered Valuer (SFA)',
        ],
      },
      {
        sub: 'Audit & Forensic Accounting',
        roles: [
          'Forensic Accountant', 'White-Collar Fraud Examiner', 'Financial Due Diligence (FDD) Specialist', 'Dispute & Litigation Accountant',
          'Anti-Money Laundering (AML) Auditor', 'Revenue Assurance Analyst', 'Payroll & Statutory Compliance Lead',
        ],
      },
      {
        sub: 'Taxation & Company Secretarial',
        roles: [
          'Direct Tax Consultant', 'Corporate Tax Strategist', 'GST & Indirect Tax Specialist', 'Transfer Pricing Analyst',
          'International & Cross-Border Tax Advisor', 'Expatriate Tax Specialist', 'Customs & Foreign Trade Tax Advisor', 'Company Secretary (Listed Co.)',
          'SEBI & Capital Market Compliance Officer', 'Corporate Secretarial Advisor',
        ],
      },
    ],
  },
  {
    fieldId: 'economics',
    streams: ['Humanities / Arts', 'Commerce', 'Science'],
    scienceCombo: 'Not required',
    subjects: ['Economics, Mathematics'],
    degrees: ['B.A. / B.Sc. Economics', 'M.A. / M.Sc. Economics'],
    exams: ['CUET-UG', 'ISI Admission Test', 'IIT JAM (Economics)'],
    sources: ['UGC', 'NTA'],
    groups: [
      {
        sub: 'Macroeconomics & Development',
        roles: [
          'Macroeconomist', 'Monetary Policy Economist', 'Fiscal Policy Economist', 'International Trade Economist',
          'Development Economist', 'Agricultural Economist', 'Labour Economist', 'Urban & Regional Economist',
          'Health Economist', 'Education Economist', 'Energy & Resource Economist',
        ],
      },
      {
        sub: 'Econometrics & Data Analysis',
        roles: [
          'Applied Econometrician', 'Marketplace & Pricing Economist', 'Auction Design Economist', 'Competition & Antitrust Economist',
          'Demand Forecasting Economist', 'Impact Evaluation Specialist (RCTs)',
        ],
      },
      {
        sub: 'Behavioural & Policy Economics',
        roles: [
          'Behavioural Economist', 'Nudge & Choice Architecture Specialist', 'Consumer Decision Scientist', 'Regulatory Economist',
          'Public Finance Economist', 'Climate & Carbon Economist',
        ],
      },
    ],
  },
  {
    fieldId: 'business-management',
    streams: ['Commerce', 'Science', 'Humanities / Arts', 'Interdisciplinary'],
    scienceCombo: 'Not required',
    subjects: ['Business, Economics, Communication'],
    degrees: ['BBA / BMS', 'MBA / PGDM'],
    exams: ['IPMAT', 'CAT', 'XAT', 'GMAT'],
    sources: ['UGC', 'NCS'],
    groups: [
      {
        sub: 'Strategy & Consulting',
        roles: [
          'Management Consultant', 'Strategy Consultant', 'Corporate Strategy Manager', 'M&A Integration Consultant',
          'Digital Transformation Consultant', 'Pricing Strategy Consultant', 'Go-To-Market (GTM) Strategist', 'Competitive Intelligence Analyst',
          'Chief of Staff', 'Business Operations (BizOps) Manager', 'General Manager (P&L)', 'Turnaround & Restructuring Manager',
        ],
      },
      {
        sub: 'Product & Operations Management',
        roles: [
          'Product Manager (B2B SaaS)', 'Consumer Product Manager', 'Growth Product Manager', 'Technical Product Manager',
          'AI Product Manager', 'Platform Product Manager', 'Product Operations Manager', 'Product Analyst',
          'Program Manager', 'Technical Program Manager (TPM)', 'Agile Coach / Scrum Master', 'Project Management Office (PMO) Lead',
          'Operations Manager', 'Facility & Workplace Operations Lead', 'Customer Operations Manager', 'Service Delivery Manager',
        ],
      },
      {
        sub: 'Human Resources & Supply Chain',
        roles: [
          'HR Business Partner (HRBP)', 'Talent Acquisition Specialist', 'Technical Recruiter', 'Executive Search Consultant',
          'Campus Recruitment Lead', 'Compensation & Benefits Analyst', 'People Analytics Specialist', 'Organisational Development Consultant',
          'Diversity, Equity & Inclusion (DEI) Lead', 'Employee Relations Specialist', 'Learning & Development (L&D) Manager', 'HRIS Specialist',
          'Supply Chain Analyst', 'Demand Planner', 'Inventory & S&OP Manager', 'Logistics & Fleet Manager',
          'Warehouse & Fulfilment Manager', 'Cold-Chain Logistics Specialist', 'Strategic Procurement Manager', 'Vendor & Supplier Quality Lead',
          'Import-Export & Customs Specialist',
        ],
      },
    ],
  },
  {
    fieldId: 'law-legal',
    streams: ['Humanities / Arts', 'Commerce', 'Science'],
    scienceCombo: 'Not required',
    subjects: ['Legal Studies, Political Science, English (any Class 12 for CLAT)'],
    degrees: ['5-Year Integrated LL.B', '3-Year LL.B', 'LL.M'],
    exams: ['CLAT', 'AILET', 'SLAT', 'AIBE'],
    sources: ['BCI', 'CLAT'],
    licensing: 'Bar Council of India (AIBE) enrollment required for court litigation in India.',
    groups: [
      {
        sub: 'Litigation & Judiciary',
        roles: [
          'Civil Litigation Advocate', 'Criminal Defence Lawyer', 'Public Prosecutor', 'Constitutional Lawyer',
          'High Court / Supreme Court Advocate-on-Record', 'Family & Matrimonial Lawyer', 'Real Estate & Property Lawyer', 'Labour & Employment Lawyer',
          'Consumer Protection Lawyer', 'Arbitration & Mediation Counsel', 'Judicial Magistrate', 'District / High Court Judge',
          'Judicial Law Clerk', 'Legal Aid Counsel',
        ],
      },
      {
        sub: 'Corporate & Tax Law',
        roles: [
          'M&A Corporate Lawyer', 'Private Equity / Venture Capital Lawyer', 'Banking & Finance Lawyer', 'Capital Markets / Securities Lawyer',
          'Insolvency & Bankruptcy Lawyer', 'Competition & Antitrust Lawyer', 'Tax Litigation Lawyer', 'Indirect Tax (GST) Counsel',
          'In-House General Counsel', 'Contract Management Specialist', 'Legal Operations Manager', 'Maritime & Admiralty Lawyer',
        ],
      },
      {
        sub: 'Technology, IP & Environmental Law',
        roles: [
          'Patent Attorney / Patent Agent', 'Trademark & Copyright Lawyer', 'Media & Entertainment Lawyer', 'Sports Lawyer',
          'Data Privacy & Cyber Law Counsel', 'AI Regulation & Ethics Counsel', 'Fintech Regulatory Lawyer', 'Space & Aviation Lawyer',
          'Environmental & Climate Lawyer', 'Energy & Infrastructure Lawyer', 'Human Rights Lawyer', 'International Humanitarian Lawyer',
        ],
      },
    ],
  },
  {
    fieldId: 'humanities-social',
    streams: ['Humanities / Arts', 'Science', 'Commerce'],
    scienceCombo: 'Not required',
    subjects: ['Psychology, Sociology, History, Philosophy, Literature'],
    degrees: ['B.A. / B.Sc. (Hons)', 'M.A. / M.Sc.', 'MSW'],
    exams: ['CUET-UG', 'CUET-PG', 'UGC-NET'],
    sources: ['UGC', 'RCI', 'NTA'],
    groups: [
      {
        sub: 'Psychology & Cognitive Science',
        roles: [
          'Clinical Psychologist', 'Counselling Psychologist', 'Child & Adolescent Psychologist', 'School Psychologist',
          'Industrial-Organisational Psychologist', 'Neuropsychologist', 'Forensic Psychologist', 'Sports Psychologist',
          'Health Psychologist', 'Rehabilitation Psychologist', 'Cognitive Scientist', 'Human Factors & Ergonomics Specialist',
          'Psychotherapist', 'Art & Expressive Therapist', 'Marriage & Family Therapist',
        ],
      },
      {
        sub: 'Sociology, Anthropology & Social Work',
        roles: [
          'Sociologist', 'Quantitative Social Researcher', 'Qualitative / Ethnographic Researcher', 'Demographer & Population Analyst',
          'Cultural Anthropologist', 'Biological / Forensic Anthropologist', 'Linguistic Anthropologist', 'Social Worker (Medical/Psychiatric)',
          'Child Welfare Specialist', 'Community Development Officer', 'CSR (Corporate Social Responsibility) Manager', 'NGO Program Director',
          'Gender & Inclusion Specialist', 'Disaster Relief Coordinator', 'Gerontology & Elder-Care Specialist',
        ],
      },
      {
        sub: 'History, Philosophy & Languages',
        roles: [
          'Historian', 'Economic & Business Historian', 'Oral Historian', 'Field Archaeologist',
          'Epigraphist & Numismatist', 'Heritage Conservation Specialist', 'Museum Curator', 'Archivist & Records Manager',
          'Philosopher', 'Bioethicist', 'AI & Technology Ethicist', 'Geographer & Cartographer',
          'GIS (Geographic Information Systems) Analyst', 'Remote Sensing Specialist', 'Urban & Regional Planner', 'Computational Linguist',
          'Lexicographer', 'Literary Translator', 'Technical & Legal Translator', 'Conference Interpreter',
          'Sign Language Interpreter', 'Foreign Language Specialist', 'Literary Critic', 'Comparative Literature Scholar',
        ],
      },
    ],
  },
  {
    fieldId: 'government-public',
    streams: ['Humanities / Arts', 'Commerce', 'Science'],
    scienceCombo: 'Not required',
    subjects: ['Political Science, Public Admin, Economics (any degree for UPSC)'],
    degrees: ['Any Recognised Bachelor’s', 'M.A. Public Policy / MPP'],
    exams: ['UPSC CSE', 'State PSC', 'SSC CGL'],
    sources: ['UPSC', 'UGC'],
    groups: [
      {
        sub: 'Civil Services & Diplomacy',
        roles: [
          'IAS Officer (Administrative Service)', 'IPS Officer (Police Service)', 'IFS Officer (Foreign Service / Diplomat)', 'IRS Officer (Revenue & Tax)',
          'IA&AS Officer (Audit & Accounts)', 'Indian Forest Service (IFoS) Officer', 'State Civil Services Officer (SDM/DSP)', 'Municipal Commissioner / Civic Officer',
          'Election Commission Officer', 'Trade & Cultural Attaché', 'Multilateral Diplomat (UN/World Bank)',
        ],
      },
      {
        sub: 'Public Policy & Legislative Research',
        roles: [
          'Public Policy Analyst', 'Legislative Assistant (LAMP)', 'Parliamentary Researcher', 'Political Analyst',
          'Political Campaign Strategist', 'Psephologist (Election Data Analyst)', 'Public Affairs & Government Relations Lead', 'Think Tank Fellow',
          'Monitoring & Evaluation (M&E) Specialist', 'Regulatory Affairs Policy Advisor', 'Digital Public Infrastructure (DPI) Policy Lead',
        ],
      },
      {
        sub: 'Urban & Regional Administration',
        roles: [
          'Smart City Mission Planner', 'Public Transit Policy Planner', 'Rural Development Officer', 'Housing & Slum Redevelopment Planner',
          'Public Health Administrator', 'Disaster Management Authority Officer',
        ],
      },
    ],
  },
  {
    fieldId: 'defence-intelligence',
    streams: ['Science', 'Humanities / Arts', 'Commerce'],
    scienceCombo: 'PCM (for Technical/Air Force/Navy)',
    subjects: ['Mathematics, Physics, General Studies'],
    degrees: ['NDA / CDS / AFCAT Entry', 'B.Tech / B.Sc. / B.A.'],
    exams: ['UPSC NDA', 'UPSC CDS', 'AFCAT', 'CAPF'],
    sources: ['UPSC', 'NCS'],
    groups: [
      {
        sub: 'Armed Forces (Army, Navy, Air Force)',
        roles: [
          'Indian Army Infantry Officer', 'Army Armoured & Artillery Officer', 'Army Corps of Engineers Officer', 'Army Signals & Cyber Officer',
          'Indian Navy Executive Officer', 'Navy Submarine & Naval Aviation Officer', 'Navy Electrical & Marine Engineering Officer', 'Indian Air Force Fighter Pilot',
          'Air Force Transport & Helicopter Pilot', 'Air Force Aeronautical Engineer', 'Indian Coast Guard Officer', 'CAPF Assistant Commandant (CRPF/BSF/CISF)',
        ],
      },
      {
        sub: 'Defence R&D',
        roles: [
          'DRDO Defence Scientist', 'Radar & Electronic Warfare Engineer', 'Missile & Propulsion Scientist', 'Naval Sonar & Underwater Systems Engineer',
          'Ballistics & Armament Engineer', 'Defence Materials & Stealth Scientist',
        ],
      },
      {
        sub: 'Intelligence & Law Enforcement',
        roles: [
          'Intelligence Analyst', 'OSINT (Open-Source Intelligence) Analyst', 'Geospatial Intelligence (GEOINT) Analyst', 'Counter-Terrorism Analyst',
          'Cybercrime Investigator', 'Forensic Ballistics Examiner', 'Forensic Toxicologist', 'DNA & Serology Forensic Scientist',
          'Questioned Documents Examiner', 'Crime Scene Investigator',
        ],
      },
    ],
  },
  {
    fieldId: 'research-academia',
    streams: ['Science', 'Humanities / Arts', 'Interdisciplinary'],
    scienceCombo: 'PCMB',
    subjects: ['Physics, Chemistry, Biology, Mathematics'],
    degrees: ['Integrated M.Sc. (IISER/NISER)', 'B.S. / M.Sc. + Ph.D.'],
    exams: ['IISER IAT', 'NEST', 'CSIR-NET', 'UGC-NET', 'IIT JAM'],
    sources: ['UGC', 'NTA'],
    groups: [
      {
        sub: 'Physical & Chemical Sciences',
        roles: [
          'Theoretical Physicist', 'Astrophysicist', 'Cosmologist', 'Observational Astronomer',
          'Nuclear Physicist', 'Particle & High-Energy Physicist', 'Quantum Computing Physicist', 'Condensed Matter Physicist',
          'Plasma Physicist', 'Optics & Photonics Scientist', 'Organic Chemist', 'Inorganic Chemist',
          'Physical Chemist', 'Analytical Chemist', 'Medicinal Chemist', 'Computational Chemist',
          'Polymer & Macromolecular Chemist', 'Electrochemist', 'Atmospheric Chemist',
        ],
      },
      {
        sub: 'Biological & Earth Sciences',
        roles: [
          'Molecular Biologist', 'Cell Biologist', 'Geneticist', 'Genomics & Sequencing Scientist',
          'Microbiologist', 'Virologist', 'Mycologist', 'Immunologist',
          'Biochemist', 'Structural Biologist', 'Neuroscientist', 'Developmental Biologist',
          'Evolutionary Biologist', 'Bioinformatics Scientist', 'Computational Biologist', 'Synthetic Biologist',
          'Zoologist', 'Wildlife Biologist', 'Marine Biologist', 'Entomologist',
          'Ornithologist', 'Botanist', 'Plant Geneticist', 'Ecologist',
          'Geologist', 'Hydrogeologist', 'Geophysicist', 'Seismologist',
          'Meteorologist', 'Oceanographer', 'Glaciologist', 'Palaeontologist',
        ],
      },
      {
        sub: 'University Academia & Independent Research',
        roles: [
          'University Professor', 'Assistant Professor / Lecturer', 'Postdoctoral Research Fellow', 'Scientific Officer (ISRO/BARC/TIFR)',
          'Laboratory Director', 'Independent Research Fellow', 'Science Policy Researcher', 'Academic Journal Editor',
          'Research Grant & Funding Manager', 'Technology Transfer Officer',
        ],
      },
    ],
  },
  {
    fieldId: 'design-architecture',
    streams: ['Humanities / Arts', 'Science', 'Commerce', 'Vocational and Skill-Based'],
    scienceCombo: 'PCM (required for B.Arch)',
    subjects: ['Design, Fine Arts (PCM mandatory for Architecture)'],
    degrees: ['B.Des', 'B.Arch', 'BFA', 'M.Des'],
    exams: ['UCEED', 'NID DAT', 'NATA', 'JEE Main Paper 2'],
    sources: ['UCEED', 'COA', 'UGC'],
    licensing: 'COA registration legally required for Architect title; no license required for UX/UI/Product/Graphic Design.',
    groups: [
      {
        sub: 'UX/UI & Product Design',
        roles: [
          'UX Designer', 'UI Designer', 'Digital Product Designer', 'Design Systems Architect',
          'Interaction Designer', 'UX Researcher', 'Service Designer', 'Information Architect',
          'Voice & Conversational UX Designer', 'AR/VR Spatial UX Designer', 'Accessibility Designer', 'DesignOps Manager',
        ],
      },
      {
        sub: 'Graphic, Motion & Industrial Design',
        roles: [
          'Graphic Designer', 'Brand Identity Designer', 'Typeface & Font Designer', 'Editorial & Book Designer',
          'Packaging Designer', 'Wayfinding & Environmental Graphic Designer', 'Data Visualisation Designer', 'Infographic Designer',
          'Industrial / Product Designer (Hardware)', 'Automotive Exterior/Interior Designer', 'Furniture Designer', 'Toy & Play Designer',
          'Lighting Product Designer', 'Medical Device Industrial Designer', 'Exhibition & Spatial Designer', 'Retail & Pop-up Designer',
        ],
      },
      {
        sub: 'Architecture & Urban Design',
        roles: [
          'Architect', 'Sustainable / Net-Zero Architect', 'Heritage Conservation Architect', 'Healthcare Facility Architect',
          'Hospitality & Resort Architect', 'Landscape Architect', 'Interior Architect', 'Interior Designer',
          'Urban Designer', 'Acoustic Architect', 'Computational / Parametric Architect',
        ],
      },
    ],
  },
  {
    fieldId: 'film-entertainment',
    streams: ['Humanities / Arts', 'Commerce', 'Science', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['Media, Film, Literature (Portfolio-first)'],
    degrees: ['B.A. Film & TV', 'FTII / SRFTI Diploma', 'B.Sc. Animation'],
    exams: ['FTII JET', 'Portfolio / Reel'],
    sources: ['FTII', 'MESC'],
    groups: [
      {
        sub: 'Directing, Writing & Producing',
        roles: [
          'Feature Film Director', 'OTT Series Director', 'Commercial & Ad Film Director', 'Documentary Filmmaker',
          'Assistant Director (1st/2nd AD)', 'Screenwriter', 'Dialogue Writer', 'Script Supervisor',
          'Showrunner', 'Film & OTT Producer', 'Line Producer', 'Executive Producer',
          'Casting Director', 'Location Manager', 'Production Designer (Art Direction)', 'Set Decorator & Prop Master',
          'Cinematographer (DOP)', 'Steadicam Operator', 'Gaffer (Chief Lighting Technician)', 'Stunt Coordinator',
          'Intimacy Coordinator', 'Film Festival Programmer',
        ],
      },
      {
        sub: 'Post-Production, Editing & VFX',
        roles: [
          'Film Editor', 'Documentary Editor', 'Trailer & Promo Editor', 'DI Colourist',
          'Online / Finishing Editor', 'Assistant Editor', 'Post-Production Supervisor', 'VFX Supervisor',
          'VFX Compositor (Nuke)', '3D Matchmove & Tracking Artist', 'Rotoscoping & Prep Artist', 'Houdini FX Simulation Artist',
          'Matte Painter', 'Look-Dev & Lighting TD', 'Virtual Production (LED Volume) Artist',
        ],
      },
      {
        sub: 'Animation, Voice Acting & Dubbing',
        roles: [
          '2D Classical Animator', '2D Rigged Animator', '3D Character Animator', 'Storyboard Artist',
          'Character Concept Artist', 'Environment Concept Artist', '3D Modeller & Sculptor', 'Character Rigger & Technical Animator',
          'Stop-Motion Animator', 'Voice Actor (Animation & Games)', 'Dubbing Artist (OTT Localisation)', 'Audiobook Narrator',
          'Commercial Voiceover Artist', 'ADR & Dubbing Director',
        ],
      },
    ],
  },
  {
    fieldId: 'media-journalism',
    streams: ['Humanities / Arts', 'Commerce', 'Science'],
    scienceCombo: 'Not required',
    subjects: ['English, Journalism, Political Science'],
    degrees: ['BJMC / B.A. Mass Communication', 'PG Diploma (IIMC/ACJ)'],
    exams: ['CUET-UG', 'IIMC Entrance'],
    sources: ['UGC', 'NTA'],
    groups: [
      {
        sub: 'Investigative & Digital Journalism',
        roles: [
          'Investigative Journalist', 'Data Journalist', 'Political Correspondent', 'Business & Financial Journalist',
          'Science & Health Journalist', 'Climate & Environment Reporter', 'Sports Journalist', 'Tech & AI Reporter',
          'Foreign Correspondent', 'Broadcast News Anchor', 'News Producer', 'Fact-Checker / OSINT Editor',
        ],
      },
      {
        sub: 'Publishing, Editing & Ghostwriting',
        roles: [
          'Commissioning Book Editor', 'Copy Editor & Proofreader', 'Managing Magazine Editor', 'Literary Agent',
          'Executive Ghostwriter', 'Memoir & Non-Fiction Ghostwriter', 'Technical Writer', 'API Documentation Writer',
          'Grant & Proposal Writer', 'Speechwriter', 'Subtitling & Captioning Specialist',
        ],
      },
      {
        sub: 'Photojournalism & Newsletters',
        roles: [
          'Photojournalist', 'Editorial Portrait Photographer', 'Commercial Product Photographer', 'Wildlife & Travel Photographer',
          'Food Photographer', 'Architectural Photographer', 'Sports Action Photographer', 'Wedding & Event Photographer',
          'Independent Newsletter Publisher', 'Niche Media Blogger', 'Book & Culture Critic',
        ],
      },
    ],
  },
  {
    fieldId: 'content-creation',
    streams: ['Humanities / Arts', 'Commerce', 'Science', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['No mandatory Class 12 subjects'],
    degrees: ['B.A. Mass Communication', 'Domain Degree + Portfolio'],
    exams: ['Portfolio / Channel Analytics'],
    sources: ['MESC', 'NSDC'],
    groups: [
      {
        sub: 'Video Content & Streaming',
        roles: [
          'YouTube Long-Form Creator', 'Educational Creator', 'Finance & Investing Creator', 'Tech & Gadget Reviewer',
          'Documentary Video Essayist', 'Short-Form Creator (Reels/Shorts)', 'Live Streamer (Twitch/YouTube)', 'IRL & Travel Vlogger',
          'Food & Culinary Creator', 'Fitness & Wellness Creator', 'Beauty & Skincare Creator', 'Science Communicator',
        ],
      },
      {
        sub: 'Creator Production & Growth Roles',
        roles: [
          'Long-Form YouTube Editor', 'Short-Form Retention Editor', 'Gaming Video Editor', 'Podcast Video Editor',
          'Wedding Film Editor', 'Motion Graphics Designer', 'Thumbnail & Packaging Designer', 'YouTube Scriptwriter',
          'Retention & Hook Strategist', 'YouTube Channel Manager', 'Creator Creative Producer', 'Audience Development Specialist',
          'Content Operations Manager', 'Creator Talent Manager', 'Sponsorship & Brand Deal Agent',
        ],
      },
      {
        sub: 'Podcasting, Blogs & Meme Culture',
        roles: [
          'Podcast Host & Producer', 'Narrative Audio Documentarian', 'Podcast Booking & Research Producer', 'Meme Creator & Internet Satirist',
          'Brand Meme Strategist', 'Digital Community Newsletter Writer', 'Virtual / VTuber Creator',
        ],
      },
    ],
  },
  {
    fieldId: 'comedy-performing',
    streams: ['Humanities / Arts', 'Commerce', 'Science', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['Theatre, Literature, Performing Arts (Open-mic / Portfolio)'],
    degrees: ['B.A. Performing Arts / Theatre', 'NSD Diploma'],
    exams: ['NSD Entrance / Open Mics'],
    sources: ['NSD', 'MESC'],
    groups: [
      {
        sub: 'Stand-up, Sketch & Improv Comedy',
        roles: [
          'Stand-up Comedian', 'Touring Comedy Headliner', 'Sketch Comedian', 'Improvisational (Improv) Performer',
          'Crowd-Work Specialist', 'Musical Comedian', 'Ventriloquist / Prop Comedian', 'Digital Comedy Creator',
          'Live Comedy Show Producer', 'Comedy Club Booker & Curator',
        ],
      },
      {
        sub: 'Comedy & Sitcom Writing',
        roles: [
          'Comedy Writer', 'Sitcom Staff Writer', 'Late-Night Monologue Writer', 'Satirical News Writer',
          'Comedy Punch-Up Specialist', 'Roast & Award-Show Writer', 'Animated Comedy Writer',
        ],
      },
      {
        sub: 'Theatre, Acting & Live Performance',
        roles: [
          'Stage & Theatre Actor', 'Screen Actor (Film/OTT)', 'Theatre Director', 'Playwright',
          'Classical / Contemporary Dancer', 'Choreographer', 'Mime & Physical Theatre Artist', 'Magician & Illusionist',
          'Puppeteer', 'Stand-In & Body Double',
        ],
      },
    ],
  },
  {
    fieldId: 'music-audio',
    streams: ['Humanities / Arts', 'Commerce', 'Science', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['Music, Audio Physics (Portfolio-first)'],
    degrees: ['B.A. Music', 'B.Sc. Sound Engineering', 'Audio Conservatory'],
    exams: ['FTII Sound / Portfolio'],
    sources: ['FTII', 'MESC'],
    groups: [
      {
        sub: 'Music Production & Composition',
        roles: [
          'Music Producer (Pop/Hip-Hop/Indie)', 'Film Score Composer', 'Video Game Music Composer', 'Jingle & Ad Music Composer',
          'Playback Singer', 'Classical Vocalist / Instrumentalist', 'Session Musician', 'Orchestral Arranger',
          'Songwriter & Lyricist', 'Music Supervisor (Film/OTT)', 'A&R (Artists & Repertoire) Manager',
        ],
      },
      {
        sub: 'DJing & Live Audio',
        roles: [
          'Club & Festival DJ', 'Turntablist', 'Wedding & Private Event DJ', 'Radio Jockey (RJ)',
          'Live Concert FOH Sound Engineer', 'Monitor Sound Engineer', 'Stage & Acoustic Technician',
        ],
      },
      {
        sub: 'Sound Engineering & Podcast Audio',
        roles: [
          'Recording Studio Engineer', 'Mixing Engineer', 'Mastering Engineer', 'Dolby Atmos / Spatial Audio Engineer',
          'Foley Artist', 'Game Audio Designer (Wwise/FMOD)', 'Podcast Audio Editor & Designer', 'Acoustic Consultant',
        ],
      },
    ],
  },
  {
    fieldId: 'gaming-esports',
    streams: ['Science', 'Humanities / Arts', 'Commerce', 'Vocational and Skill-Based'],
    scienceCombo: 'PCM (for Engine/Graphics Dev)',
    subjects: ['Computer Science, Art/Design, Game Studies'],
    degrees: ['B.Tech CS', 'B.Des Game Design'],
    exams: ['JEE / UCEED / Game Jam Portfolio'],
    sources: ['AICTE', 'MESC'],
    groups: [
      {
        sub: 'Game Development & Design',
        roles: [
          'Gameplay Programmer', 'Game Engine / Graphics Programmer', 'Multiplayer Network Programmer', 'Game AI Programmer',
          'Game Systems Designer', 'Level Designer', 'Combat & Mechanics Designer', 'Game Economy & Monetisation Designer',
          'Game Narrative Designer', '3D Environment Artist (Games)', 'Technical Artist (Shaders/Tools)', 'Game UI/UX Designer',
          'Indie Game Developer', 'XR / VR Game Developer',
        ],
      },
      {
        sub: 'Esports Competition & Coaching',
        roles: [
          'Professional Esports Player', 'In-Game Leader (IGL)', 'Esports Head Coach', 'Esports Strategic / VOD Analyst',
          'Esports Team Manager', 'Esports Tournament Organiser', 'Esports Shoutcaster & Desk Host', 'Esports Broadcast Observer',
        ],
      },
      {
        sub: 'Game Testing & Gaming Content',
        roles: [
          'Functional Game QA Tester', 'Automated Game QA Engineer', 'Game Localisation Tester', 'Gaming Content Creator',
          'Speedrunner & Challenge Creator', 'Game Community Manager',
        ],
      },
    ],
  },
  {
    fieldId: 'sports',
    streams: ['Humanities / Arts', 'Science', 'Commerce', 'Vocational and Skill-Based'],
    scienceCombo: 'PCB (for Sports Physio/Medicine)',
    subjects: ['Physical Education, Biology, Statistics'],
    degrees: ['B.P.Ed', 'B.Sc. Sports Science', 'Sports Management'],
    exams: ['NIS Coaching / CUET'],
    sources: ['NSDC', 'NCS'],
    groups: [
      {
        sub: 'Professional Athletics & Coaching',
        roles: [
          'Professional Cricketer / Footballer / Athlete', 'Head Sports Coach', 'Strength & Conditioning Coach', 'Biomechanics Specialist',
          'Athletic Scout & Talent Identifier', 'Sports Referee / Umpire', 'Adventure Sports Instructor', 'Yoga & Mobility Instructor',
        ],
      },
      {
        sub: 'Sports Analytics & Management',
        roles: [
          'Sports Data & Performance Analyst', 'Match Video Analyst', 'Sports Franchise General Manager', 'Athlete Agent & Representation',
          'Sports Sponsorship Manager', 'Stadium & League Operations Manager', 'Sports Broadcast Producer',
        ],
      },
      {
        sub: 'Sports Physiotherapy & Medicine',
        roles: [
          'Sports Physiotherapist', 'Sports Nutritionist', 'Athletic Trainer', 'Exercise Physiologist',
        ],
      },
    ],
  },
  {
    fieldId: 'fashion-beauty',
    streams: ['Humanities / Arts', 'Commerce', 'Science', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['Design, Art, Textiles'],
    degrees: ['B.Des Fashion Design (NIFT/NID)', 'Fashion Business'],
    exams: ['NIFT', 'NID DAT'],
    sources: ['UGC', 'NSDC'],
    groups: [
      {
        sub: 'Fashion & Textile Design',
        roles: [
          'Apparel Fashion Designer', 'Couture & Bridal Designer', 'Menswear / Womenswear Designer', 'Footwear & Accessories Designer',
          'Jewellery Designer', '3D Digital Fashion Designer (CLO3D)', 'Textile & Surface Pattern Designer', 'Sustainable Fashion Technologist',
          'Pattern Maker & Garment Technologist', 'Fashion Merchandiser', 'Apparel Buyer',
        ],
      },
      {
        sub: 'Styling & Costume Design',
        roles: [
          'Celebrity & Editorial Stylist', 'E-Commerce Fashion Stylist', 'Film & Theatre Costume Designer', 'Personal Wardrobe Consultant',
          'Runway & Fashion Show Producer',
        ],
      },
      {
        sub: 'Beauty & Creative Direction',
        roles: [
          'Editorial Makeup Artist', 'Prosthetic & SFX Makeup Artist', 'Hair Stylist & Colourist', 'Cosmetic Formulator (Chem)',
          'Beauty Brand Creative Director', 'Fragrance / Perfumer Specialist',
        ],
      },
    ],
  },
  {
    fieldId: 'marketing-advertising',
    streams: ['Commerce', 'Humanities / Arts', 'Science', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['Marketing, Communication, Statistics'],
    degrees: ['BBA Marketing', 'B.A. Mass Comm', 'MBA Marketing'],
    exams: ['CUET-UG', 'CAT', 'MICA MICAT'],
    sources: ['UGC', 'NCS'],
    groups: [
      {
        sub: 'Brand & Product Marketing',
        roles: [
          'Brand Manager', 'Product Marketing Manager (PMM)', 'Category Marketing Manager', 'Field & Experiential Marketer',
          'Influencer Marketing Manager', 'Public Relations (PR) Specialist', 'Crisis Communications Lead', 'Employer Branding Manager',
          'Market Research Analyst', 'Consumer Insights Lead',
        ],
      },
      {
        sub: 'Performance & Growth Marketing',
        roles: [
          'Growth Marketer', 'Performance Marketing Manager', 'SEO (Search Engine Optimisation) Specialist', 'Paid Search (SEM/PPC) Specialist',
          'Paid Social Media Buyer', 'Lifecycle & CRM Email Marketer', 'Conversion Rate Optimisation (CRO) Specialist', 'Affiliate Marketing Manager',
          'App Store Optimisation (ASO) Specialist', 'Marketing Attribution Analyst',
        ],
      },
      {
        sub: 'Copywriting & Community Management',
        roles: [
          'Direct-Response Copywriter', 'Brand & Ad Agency Copywriter', 'Creative Strategist (Ads)', 'UX Writer',
          'Community Manager', 'Developer Relations (DevRel) Lead', 'Social Media Strategist',
        ],
      },
    ],
  },
  {
    fieldId: 'sales-bd',
    streams: ['Commerce', 'Humanities / Arts', 'Science'],
    scienceCombo: 'Not required',
    subjects: ['Business, Communication'],
    degrees: ['BBA / B.Com / B.Tech', 'MBA'],
    exams: ['CUET / CAT / Campus'],
    sources: ['NCS'],
    groups: [
      {
        sub: 'Enterprise & B2B Sales',
        roles: [
          'Sales Development Representative (SDR)', 'Account Executive (SMB/Mid-Market)', 'Enterprise Account Executive', 'Solutions / Pre-Sales Engineer',
          'Customer Success Manager (CSM)', 'Key Account Manager', 'Medical & Pharma Sales Specialist', 'SaaS Renewal & Expansion Manager',
        ],
      },
      {
        sub: 'Partnerships & Business Development',
        roles: [
          'Business Development Manager', 'Channel & Alliance Partner Manager', 'Ecosystem Partnerships Lead', 'B2G (Business-to-Government) Sales Lead',
          'Franchise Development Manager', 'International Export Sales Manager',
        ],
      },
      {
        sub: 'Sales Operations & Revenue',
        roles: [
          'Revenue Operations (RevOps) Manager', 'Sales Operations Analyst', 'Sales Enablement & Training Lead', 'Deal Desk Analyst',
        ],
      },
    ],
  },
  {
    fieldId: 'education-training',
    streams: ['Humanities / Arts', 'Science', 'Commerce'],
    scienceCombo: 'Not required',
    subjects: ['Teaching Subject, Education, Psychology'],
    degrees: ['B.Ed. / ITEP', 'M.Ed.', 'Ph.D.'],
    exams: ['NCET', 'CTET', 'UGC-NET'],
    sources: ['NCTE', 'RCI', 'UGC'],
    licensing: 'CTET/State TET + B.Ed. required for recognised K–12 schools; RCI registration for Special Educators.',
    groups: [
      {
        sub: 'K–12 & Special Education',
        roles: [
          'Early Childhood / Montessori Educator', 'Primary School Teacher', 'High School Mathematics Teacher', 'High School Physics Teacher',
          'High School Chemistry Teacher', 'High School Biology Teacher', 'High School English & Humanities Teacher', 'School Principal / Academic Dean',
          'Special Educator (Autism/LD)', 'Learning Support Specialist', 'School Career Counsellor', 'IB / Cambridge Curriculum Coordinator',
        ],
      },
      {
        sub: 'EdTech & Instructional Design',
        roles: [
          'Instructional Designer', 'Learning Experience Designer (LXD)', 'Curriculum Architect', 'EdTech Product Specialist',
          'Assessment & Psychometric Item Writer', 'Gamified Learning Designer',
        ],
      },
      {
        sub: 'Online Educators & Corporate Training',
        roles: [
          'Independent Online Educator', 'Cohort-Based Course Creator', 'Competitive Exam Mentor', 'Corporate Leadership Trainer',
          'Technical & Cloud Trainer', 'Soft-Skills & Executive Coach', 'Academic Admissions Counsellor',
        ],
      },
    ],
  },
  {
    fieldId: 'agriculture-food',
    streams: ['Science', 'Commerce'],
    scienceCombo: 'PCB (or PCM for Agri Engg)',
    subjects: ['Biology, Chemistry, Agriculture'],
    degrees: ['B.Sc. Agriculture', 'B.Tech Food Tech / Agri Engg'],
    exams: ['ICAR AIEEA (CUET)', 'GATE'],
    sources: ['ICAR', 'AICTE'],
    groups: [
      {
        sub: 'Agronomy & Agricultural Science',
        roles: [
          'Agronomist', 'Soil Scientist', 'Plant Breeder & Seed Geneticist', 'Horticulturist',
          'Entomologist (Crop Protection)', 'Plant Pathologist', 'Hydroponics & Vertical Farming Specialist', 'Organic & Regenerative Farm Advisor',
          'Aquaculture & Fisheries Scientist', 'Sericulture & Apiculture Specialist', 'Dairy Farm Technologist', 'Forestry & Agroforestry Officer',
        ],
      },
      {
        sub: 'Food Technology & Nutrition',
        roles: [
          'Food Technologist', 'Food Safety & FSSAI Quality Officer', 'Sensory & Flavour Scientist', 'Food Packaging Technologist',
          'Dairy & Beverage Technologist', 'Plant-Based Protein R&D Scientist', 'Public Health Nutritionist',
        ],
      },
      {
        sub: 'AgriTech & Supply',
        roles: [
          'Precision Agriculture / Drone Analyst', 'Agri-Business & Commodity Manager', 'Agricultural Economist', 'Agricultural Machinery Engineer',
          'Cold-Storage & Post-Harvest Engineer', 'Rural Agri-Credit Officer',
        ],
      },
    ],
  },
  {
    fieldId: 'environment-sustainability',
    streams: ['Science', 'Commerce', 'Humanities / Arts', 'Interdisciplinary'],
    scienceCombo: 'PCMB',
    subjects: ['Environmental Science, Biology, Chemistry, Economics'],
    degrees: ['B.Sc./B.Tech Environmental Science', 'M.Sc. Climate / ESG'],
    exams: ['CUET', 'GATE'],
    sources: ['UGC', 'AICTE'],
    groups: [
      {
        sub: 'Climate & Environmental Science',
        roles: [
          'Climate Scientist', 'Climate Risk Modeller', 'Environmental Impact Assessment (EIA) Consultant', 'Air Quality & Emissions Specialist',
          'Water Conservation & Watershed Scientist', 'Biodiversity & Wildlife Conservationist', 'Marine Conservationist', 'Soil Remediation Specialist',
          'Circular Economy Designer', 'E-Waste & Recycling Operations Lead',
        ],
      },
      {
        sub: 'ESG & Sustainability Consulting',
        roles: [
          'ESG Reporting & BRSR Analyst', 'Corporate Sustainability Manager', 'Sustainable Supply Chain Auditor', 'Green Finance & Bonds Analyst',
          'Lifecycle Assessment (LCA) Specialist',
        ],
      },
      {
        sub: 'Carbon Markets & Clean Energy',
        roles: [
          'Carbon Accounting (GHG) Specialist', 'Carbon Credit Project Developer', 'Clean Energy Transition Analyst', 'Green Hydrogen Project Analyst',
          'EV Charging Infrastructure Planner',
        ],
      },
    ],
  },
  {
    fieldId: 'aviation-aerospace',
    streams: ['Science', 'Commerce', 'Vocational and Skill-Based'],
    scienceCombo: 'PCM (mandatory for Pilot/AME)',
    subjects: ['Physics, Mathematics'],
    degrees: ['DGCA CPL', 'B.Tech Aerospace', 'BBA Aviation'],
    exams: ['DGCA Exams', 'AAI ATC', 'JEE'],
    sources: ['DGCA', 'AICTE'],
    licensing: 'DGCA CPL / AME / ATCO licenses legally required for flight, maintenance, and air traffic control.',
    groups: [
      {
        sub: 'Commercial Flying & ATC',
        roles: [
          'Commercial Airline Pilot', 'Cargo & Charter Pilot', 'Helicopter Pilot', 'Flight Instructor',
          'Air Traffic Controller (ATC)', 'Flight Dispatcher', 'Airline Cabin Crew / Purser',
        ],
      },
      {
        sub: 'Aircraft Maintenance & Management',
        roles: [
          'Aircraft Maintenance Engineer (B1 Airframe/Engine)', 'Aircraft Maintenance Engineer (B2 Avionics)', 'Aviation Safety & Quality Auditor', 'Airport Operations Manager',
          'Airline Network & Fleet Planner', 'Aviation Ground Handling Manager',
        ],
      },
      {
        sub: 'Aerospace & Drone Operations',
        roles: [
          'Commercial Drone Pilot (DGCA RPC)', 'Drone Survey & Mapping Specialist', 'Drone Fleet Operations Manager', 'Airspace & UTM Systems Planner',
        ],
      },
    ],
  },
  {
    fieldId: 'hospitality-tourism',
    streams: ['Commerce', 'Humanities / Arts', 'Science', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['Hospitality, Languages, Management'],
    degrees: ['B.Sc. Hospitality (NCHMCT)', 'Culinary Diploma'],
    exams: ['NCHMCT JEE'],
    sources: ['NTA', 'NSDC'],
    groups: [
      {
        sub: 'Hotel, Culinary & Restaurant Management',
        roles: [
          'Hotel General Manager', 'Front Office & Guest Relations Manager', 'Revenue & Yield Manager (Hotels)', 'Executive Chef',
          'Pastry & Bakery Chef', 'Sous Chef', 'Food & Beverage (F&B) Director', 'Restaurant & Cloud Kitchen Manager',
          'Sommelier & Beverage Curator', 'Barista & Specialty Coffee Roaster', 'Cruise Ship Hospitality Director',
        ],
      },
      {
        sub: 'Event Management',
        roles: [
          'Corporate Conference Producer', 'Luxury Wedding Planner', 'Music Festival & Live Concert Producer', 'Sports Event Operations Manager',
          'Exhibition & Trade Show Manager',
        ],
      },
      {
        sub: 'Tourism & Destination Planning',
        roles: [
          'Luxury & Bespoke Travel Consultant', 'Expedition & Adventure Tour Director', 'Eco-Tourism & Heritage Guide', 'Destination Marketing Manager',
          'Corporate Travel Manager',
        ],
      },
    ],
  },
  {
    fieldId: 'real-estate',
    streams: ['Commerce', 'Science', 'Humanities / Arts'],
    scienceCombo: 'Not required',
    subjects: ['Commerce, Economics, Civil/Arch'],
    degrees: ['BBA / B.Com / B.Arch / Civil Engg + MBA Real Estate'],
    exams: ['CUET / CAT / RERA'],
    sources: ['NCS', 'COA'],
    groups: [
      {
        sub: 'Real Estate Investment & REITs',
        roles: [
          'Real Estate Investment Analyst', 'REIT Portfolio Analyst', 'Real Estate Private Equity Associate', 'Commercial Property Valuer',
          'Proptech Product Analyst',
        ],
      },
      {
        sub: 'Property Management & Development',
        roles: [
          'Commercial Asset & Property Manager', 'Co-Working & Flex Space Manager', 'Residential Township Manager', 'Real Estate Project Developer',
          'Land Acquisition & RERA Specialist', 'Commercial Leasing Broker',
        ],
      },
    ],
  },
  {
    fieldId: 'skilled-trades',
    streams: ['Vocational and Skill-Based', 'Science', 'Commerce', 'Humanities / Arts'],
    scienceCombo: 'Not required',
    subjects: ['Vocational / ITI / Polytechnic'],
    degrees: ['ITI / Polytechnic Diploma / NSDC Apprenticeship', 'B.Sc. Nautical'],
    exams: ['NSDC Skill Certification', 'IMU CET (Maritime)'],
    sources: ['NSDC', 'DGSHIP'],
    groups: [
      {
        sub: 'Electrical, Plumbing & Solar',
        roles: [
          'Licensed Residential & Commercial Electrician', 'Industrial High-Voltage Electrician', 'Solar Rooftop PV Installer', 'Master Plumber & Sanitary Technician',
          'HVAC & Refrigeration Technician', 'Elevator & Escalator Technician', 'Smart Home Automation Installer',
        ],
      },
      {
        sub: 'Automotive & EV Diagnostics',
        roles: [
          'Automotive Diagnostic Technician', 'Electric Vehicle (EV) Service Technician', 'Diesel & Heavy Equipment Mechanic', 'Auto Body & Paint Specialist',
          'Motorcycle Custom & Performance Technician',
        ],
      },
      {
        sub: 'CNC Machining, Maritime & Craft',
        roles: [
          'CNC Milling & Lathe Machinist', 'Precision Tool & Die Maker', 'TIG / MIG Certified Welder', 'Industrial PLC Maintenance Technician',
          'Merchant Navy Deck Officer (Captain)', 'Marine Engineer Officer', 'Electro-Technical Officer (ETO)', 'Carpenter & Fine Woodworker',
          'Custom Luthier / Instrument Maker', 'Watchmaker & Horology Technician', 'Ceramic & Studio Potter', 'Leather & Artisan Craftsperson',
        ],
      },
    ],
  },
  {
    fieldId: 'entrepreneurship',
    streams: ['Commerce', 'Science', 'Humanities / Arts', 'Vocational and Skill-Based'],
    scienceCombo: 'Not required',
    subjects: ['Any background; product, finance, and distribution skills'],
    degrees: ['Any degree or Self-Taught'],
    exams: ['None (Market-driven)'],
    sources: ['NCS'],
    groups: [
      {
        sub: 'App & SaaS Founders',
        roles: [
          'B2B SaaS Founder', 'Bootstrapped Indie Hacker', 'Mobile App Founder', 'AI Startup Co-Founder',
          'Developer Tooling Founder', 'Fintech Startup Founder', 'EdTech Platform Founder', 'HealthTech Startup Founder',
        ],
      },
      {
        sub: 'E-Commerce & D2C Founders',
        roles: [
          'D2C Consumer Brand Founder', 'Amazon / Marketplace Brand Builder', 'Print-on-Demand Entrepreneur', 'Dropshipping & Logistics Operator',
          'Subscription Box Founder', 'Artisanal Food & Beverage Founder',
        ],
      },
      {
        sub: 'Creator-Led & Small Businesses',
        roles: [
          'Creator-Led Media & Merch Founder', 'Digital Course & Cohort Business Owner', 'Boutique Creative Agency Founder', 'Software Consulting Studio Founder',
          'Cloud Kitchen / Cafe Founder', 'Franchise Owner-Operator',
        ],
      },
    ],
  },
  {
    fieldId: 'freelancing-independent',
    streams: ['Vocational and Skill-Based', 'Humanities / Arts', 'Commerce', 'Science'],
    scienceCombo: 'Not required',
    subjects: ['Portfolio & domain expertise'],
    degrees: ['Portfolio-first (degree optional)'],
    exams: ['None (Client portfolio)'],
    sources: ['NSDC', 'NCS'],
    groups: [
      {
        sub: 'Freelance Design, Video & Audio',
        roles: [
          'Freelance Brand & Logo Designer', 'Freelance Webflow / Framer Designer', 'Freelance UX/UI Product Designer', 'Freelance 3D & Motion Designer',
          'Freelance YouTube Video Editor', 'Freelance Commercial Colourist', 'Freelance Audio Mixing Engineer', 'Freelance Portrait & Brand Photographer',
        ],
      },
      {
        sub: 'Independent Consulting & Research',
        roles: [
          'Independent Strategy Consultant', 'Fractional CFO', 'Fractional CMO / Growth Advisor', 'Fractional CTO',
          'Independent Policy & Market Researcher', 'Independent AI Automation Consultant', 'Freelance Full-Stack Engineer', 'Freelance Data & BI Consultant',
          'Independent Career & Executive Coach', 'Freelance Technical Ghostwriter',
        ],
      },
      {
        sub: 'Reselling, Collecting & Craft',
        roles: [
          'Sneaker & Streetwear Reseller', 'Vintage Luxury & Watch Dealer', 'Rare Books & Vinyl Collector-Dealer', 'Art & Antiques Curator-Reseller',
          'Refurbished Tech Reseller', 'Independent Fine Artist (Commissions)', 'Bespoke Mural & Street Artist', 'Handmade Jewellery Maker',
        ],
      },
    ],
  },
  {
    fieldId: 'emerging-future',
    streams: ['Interdisciplinary', 'Science', 'Commerce', 'Humanities / Arts'],
    scienceCombo: 'Not required',
    subjects: ['Interdisciplinary Tech, Ethics, Climate'],
    degrees: ['B.Tech / B.Sc. / B.Des / Interdisciplinary'],
    exams: ['CUET / JEE / Portfolio'],
    sources: ['AICTE', 'UGC'],
    groups: [
      {
        sub: 'AI Alignment & Workflow Architecture',
        roles: [
          'AI Workflow & Agent Architect', 'Prompt & Context Engineer', 'Enterprise AI Adoption Lead', 'Synthetic Media Ethics Auditor',
          'AI Governance & Policy Specialist', 'Human-in-the-Loop Data Lead',
        ],
      },
      {
        sub: 'Spatial Computing (XR) & Drone Ops',
        roles: [
          'Spatial Computing (Apple Vision/XR) Developer', 'Digital Twin Architect', 'Metaverse / Virtual World Architect', 'Autonomous Fleet Operations Manager',
          'Urban Air Mobility (eVTOL) Planner',
        ],
      },
      {
        sub: 'Climate Tech & Carbon Markets',
        roles: [
          'Direct Air Capture (DAC) Process Engineer', 'Geothermal Energy Engineer', 'Agrivoltaics Specialist', 'Biodiversity Credit Verifier',
          'Blue Economy / Ocean Tech Specialist', 'Longevity & Healthspan Researcher', 'Space Debris & Orbital Analyst', 'Astrobiologist',
        ],
      },
    ],
  },
];

// Generate specialised sub-occupations for core multi-sector disciplines to reach ~2,000 genuinely distinct records
const INDUSTRY_SPECIALISATIONS = [
  { base: 'Software Engineer', domain: 'technology-computing', sub: 'Software & Systems Engineering', sectors: ['Fintech', 'HealthTech', 'EdTech', 'AgriTech', 'ClimateTech', 'LogisticsTech', 'MediaTech', 'LegalTech', 'SpaceTech', 'InsurTech', 'PropTech', 'E-Commerce', 'GovTech (DPI)', 'Gaming'] },
  { base: 'Data Analyst', domain: 'mathematics-statistics', sub: 'Statistics & Data Science', sectors: ['Healthcare', 'Retail & FMCG', 'Supply Chain', 'Telecom', 'Banking & Credit', 'Insurance', 'Sports', 'Public Policy', 'Energy & Utilities', 'Aviation', 'Real Estate', 'Media & Streaming', 'HR & People', 'Manufacturing'] },
  { base: 'Product Manager', domain: 'business-management', sub: 'Product & Operations Management', sectors: ['Payments & UPI', 'Lending & Credit', 'WealthTech', 'B2B SaaS', 'Developer Tools', 'AI Assistants', 'E-Commerce', 'EdTech', 'HealthTech', 'Logistics', 'Travel & Hospitality', 'Media & OTT', 'Cybersecurity', 'ClimateTech'] },
  { base: 'UX Designer', domain: 'design-architecture', sub: 'UX/UI & Product Design', sectors: ['Fintech Apps', 'Medical Devices', 'Enterprise SaaS', 'Automotive HMI', 'EdTech', 'E-Commerce', 'Gaming Interfaces', 'Smart Home & IoT', 'Public Digital Services', 'Travel & Mobility'] },
  { base: 'Financial Analyst', domain: 'finance-investment', sub: 'Corporate Finance, Banking & Fintech', sectors: ['Renewable Energy', 'Healthcare & Pharma', 'Technology & SaaS', 'Infrastructure', 'Real Estate & REITs', 'Consumer & Retail', 'Manufacturing & Auto', 'Telecom & Media', 'Metals & Mining', 'Aviation & Logistics'] },
  { base: 'Management Consultant', domain: 'business-management', sub: 'Strategy & Consulting', sectors: ['Financial Services', 'Healthcare & Life Sciences', 'Energy & Sustainability', 'Public Sector', 'Telecom & Tech', 'Retail & Consumer', 'Industrial Goods', 'Private Equity Due Diligence'] },
  { base: 'Research Scientist', domain: 'research-academia', sub: 'Physical & Chemical Sciences', sectors: ['Semiconductors', 'Quantum Materials', 'Clean Hydrogen', 'Battery Chemistry', 'Biopharma', 'Agrigenomics', 'Climate Modelling', 'Space Propulsion'] },
  { base: 'Technical Trainer', domain: 'education-training', sub: 'Online Educators & Corporate Training', sectors: ['Cloud & DevOps', 'Data Science & AI', 'Cybersecurity', 'CAD & Manufacturing', 'Financial Modelling', 'Enterprise ERP', 'Digital Marketing', 'UX & Product Design'] },
  { base: 'Policy Analyst', domain: 'government-public', sub: 'Public Policy & Legislative Research', sectors: ['AI & Data Governance', 'Climate & Energy', 'Public Health', 'Education Reform', 'Urban Transit', 'Trade & Tariffs', 'Fintech Regulation', 'Agriculture & Rural'] },
  { base: 'Quality Assurance Engineer', domain: 'engineering', sub: 'Mechanical & Aerospace', sectors: ['Medical Devices (ISO 13485)', 'Automotive (IATF)', 'Aerospace (AS9100)', 'Pharmaceuticals (GMP)', 'Semiconductor Fab', 'Food & Beverage', 'Construction Materials', 'Renewable Hardware'] },
];

export function generateCatalog2000(existingIdsSet) {
  const records = [];
  const usedIds = new Set(existingIdsSet);

  function addRecord(title, fieldId, sub, meta) {
    const id = slugify(title);
    if (!id || usedIds.has(id)) return;
    usedIds.add(id);

    const sources = (meta.sources || ['NCS', 'UGC']).map((k) => OFFICIAL_SOURCES[k]).filter(Boolean);
    const primaryDegree = meta.degrees?.[0] || 'Relevant Bachelor’s Degree';

    records.push({
      id,
      title,
      description: `${title} is a specialised occupation within ${sub}, applying domain expertise, practical tools, and analytical or creative judgement.`,
      domain: fieldId,
      subdomain: sub,
      fields: [{ fieldId, subcategory: sub }],
      specialisations: [
        `Applied ${title}`,
        `${sub} Operations`,
        `Senior ${title} Advisory`,
      ],
      academicEligibility: meta.streams || ['Humanities / Arts', 'Commerce', 'Science'],
      scienceCombo: meta.scienceCombo || 'Not required',
      requiredSubjects: meta.subjects || ['Class 12 pass; check specific degree prerequisites'],
      recommendedDegrees: (meta.degrees || [primaryDegree]).map((d) => ({
        name: d,
        whyUseful: `Provides recognised academic and practical foundation for ${title}.`,
      })),
      alternativeDegrees: [
        { name: 'Adjacent Bachelor’s + Postgraduate / Certification', whyUseful: 'Enables cross-stream transition with targeted skill building.' },
      ],
      educationAndPathways: {
        legallyRequired: meta.licensing || 'No statutory license legally required; degree, portfolio, or certifications govern hiring.',
        mostRelevantDegrees: (meta.degrees || [primaryDegree]).map((d) => ({
          name: d,
          whyUseful: `Core academic pathway into ${sub}.`,
        })),
        strongAlternativeDegrees: [
          { name: 'Related Discipline + Bridge Coursework', whyUseful: 'Accessible from alternative streams when supplemented with domain projects.' },
        ],
        specialisedPostgrad: [
          { name: `Master’s / PG Diploma in ${sub}`, whyUseful: 'Deepens specialisation for senior or research roles.' },
        ],
        optionalCertifications: [
          { name: `Recognised ${sub} Credential`, whyUseful: 'Validates practical competence.' },
        ],
        nonDegreePathways: [
          { name: 'Portfolio, Apprenticeship & Skill-First Entry', whyUseful: 'Demonstrates applied capability alongside or without formal degrees.' },
        ],
      },
      requiredQualifications: meta.degrees || [primaryDegree],
      professionalLicensing: meta.licensing || 'No mandatory statutory license.',
      skills: [`${sub} Fundamentals`, 'Problem Solving', 'Domain Tools', 'Communication'],
      tools: ['Industry-Standard Software & Frameworks'],
      industries: [sub],
      jobTitles: [title],
      employmentTypes: ['Full-time', 'Consulting / Independent'],
      salaryInfo: {
        india: 'Varies by city, employer tier, credentials & experience (check NCS / official pay scales)',
        international: 'Varies by country & labour market (see BLS OOH)',
        status: 'varies',
        note: 'No fabricated figures—verify current compensation via official labour portals.',
      },
      careerProgression: [`Junior ${title}`, title, `Senior ${title}`, `Lead / Principal (${sub})`],
      relatedCareers: [],
      alternativeEntryPathways: [
        {
          routeTitle: `Primary Pathway into ${title}`,
          stream: meta.streams?.[0] || 'Any Stream',
          path: `${(meta.subjects || ['Class 12'])[0]} → ${primaryDegree} → ${title}`,
          advantages: 'Direct structured preparation',
          eligibility: (meta.streams || ['Open']).join(' / '),
          additionalSkills: `${sub} practical projects`,
        },
      ],
      sources,
      lastVerified: LAST_VERIFIED_DATE,
      traits: { analytical: 72, creative: 62, people: 65, business: 65, handsOn: 75, research: 70 },
      entranceExams: meta.exams || ['CUET-UG'],
    });
  }

  // 1. Add all curated occupations from DOMAIN_CATALOG_DATA
  for (const domain of DOMAIN_CATALOG_DATA) {
    for (const grp of domain.groups) {
      for (const role of grp.roles) {
        addRecord(role, domain.fieldId, grp.sub, domain);
      }
    }
  }

  // 2. Add sector-specialised occupations (distinct industry specialisations)
  for (const spec of INDUSTRY_SPECIALISATIONS) {
    const domainMeta = DOMAIN_CATALOG_DATA.find((d) => d.fieldId === spec.domain) || DOMAIN_CATALOG_DATA[2];
    for (const sector of spec.sectors) {
      addRecord(`${spec.base} — ${sector}`, spec.domain, spec.sub, domainMeta);
    }
  }

  // 3. Add recognised clinical, engineering, creative, academic, and vocational specialisations
  const ADDITIONAL_DISCIPLINES = [
    {
      fieldId: 'humanities-social',
      sub: 'History, Philosophy & Languages',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'humanities-social'),
      items: [
        'Ancient Civilisations Historian', 'Modern South Asian Historian', 'Art Historian', 'Architectural Historian',
        'Medieval Manuscript Scholar', 'Museum Conservator (Paintings)', 'Museum Conservator (Textiles)', 'Digital Humanities Specialist',
        'Urban Geographer', 'Cultural Geographer', 'Political Geographer', 'Cartographic Designer',
        'Ethics & Compliance Philosopher', 'Logic & Formal Reasoning Researcher', 'Sanskrit & Classical Philologist', 'Hindi Literary Translator',
        'Tamil Literary Scholar', 'Bengali Literary Translator', 'French Conference Interpreter', 'German Technical Translator',
        'Japanese Business Interpreter', 'Mandarin Trade Interpreter', 'Spanish Diplomatic Translator', 'Arabic Media Translator',
      ],
    },
    {
      fieldId: 'business-management',
      sub: 'Strategy & Consulting',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'business-management'),
      items: [
        'Retail Store Operations Manager', 'Category Buyer (Fashion & Lifestyle)', 'Category Buyer (Electronics)', 'Merchandise Planner',
        'Franchise Operations Manager', 'Quality Management Systems Lead', 'ISO Compliance Consultant', 'Six Sigma Black Belt Lead',
        'Business Continuity & Risk Manager', 'Procurement Contract Negotiator', 'Fleet & Last-Mile Operations Lead', 'Maritime Chartering Broker',
        'Air Cargo Operations Manager', 'Customs House Agent (CHA)', 'Export Documentation Specialist',
      ],
    },
    {
      fieldId: 'design-architecture',
      sub: 'Graphic, Motion & Industrial Design',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'design-architecture'),
      items: [
        'Consumer Electronics Industrial Designer', 'Wearables & Smartwatch Designer', 'Kitchen & Home Appliance Designer', 'Bicycle & E-Mobility Designer',
        'Eyewear Designer', 'Luggage & Travel Gear Designer', 'Signage & Wayfinding Designer', 'Museum Exhibition Designer',
        'Trade Booth & Spatial Designer', 'Retail Store Interior Designer', 'Hospitality Interior Designer', 'Acoustic Interior Specialist',
        'Print Production & Prepress Specialist', 'Calligrapher & Lettering Artist', 'Children’s Book Illustrator', 'Medical & Scientific Illustrator',
        'Botanical Illustrator', 'Editorial Cartoonist',
      ],
    },
    {
      fieldId: 'science',
      sub: 'Applied & Interdisciplinary Sciences',
      fieldIdOverride: 'research-academia',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'research-academia'),
      items: [
        'Laser & Quantum Optics Researcher', 'Superconductivity Physicist', 'Thin-Film & Coating Scientist', 'Plasma Propulsion Scientist',
        'Radio Astronomer', 'Planetary Geologist', 'Volcanologist', 'Mineralogist',
        'Geochemist', 'Isotope Geochemist', 'Paleoclimatologist', 'Limnologist (Freshwater Scientist)',
        'Coral Reef Ecologist', 'Forestry & Conservation Scientist', 'Seed Technology Scientist', 'Mycology & Fermentation Scientist',
        'Protein Engineering Scientist', 'Stem Cell & Regenerative Biologist', 'CRISPR Gene-Editing Researcher', 'Pharmacogenomics Scientist',
        'Toxicology Researcher', 'Nanomedicine Researcher',
      ],
    },
    {
      fieldId: 'medicine-healthcare',
      sub: 'Clinical Medicine & Surgery',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'medicine-healthcare'),
      items: [
        'Paediatric Neurologist', 'Paediatric Cardiothoracic Surgeon', 'Paediatric Urologist', 'Paediatric Gastroenterologist',
        'Paediatric Haematologist', 'Paediatric Nephrologist', 'Paediatric Endocrinologist', 'Interventional Neuroradiologist',
        'Breast Surgical Oncologist', 'Gynaecologic Oncologist', 'Thoracic Surgical Oncologist', 'Musculoskeletal Oncologist',
        'Hand & Upper Extremity Surgeon', 'Foot & Ankle Orthopaedic Surgeon', 'Arthroscopy & Ligament Surgeon', 'Craniofacial Surgeon',
        'Burn & Reconstructive Surgeon', 'Oculoplastic Surgeon', 'Strabismus & Paediatric Ophthalmologist', 'Neuro-Ophthalmologist',
        'Otologist & Cochlear Implant Surgeon', 'Rhinologist & Sinus Surgeon', 'Laryngologist & Voice Surgeon', 'Sleep Apnoea ENT Specialist',
        'Andrologist & Male Fertility Specialist', 'Uro-Gynaecologist', 'Fetal Medicine & Perinatologist', 'Geriatric Cardiologist',
        'Preventive Cardiologist', 'Heart Failure & Transplant Cardiologist', 'Pulmonary Critical Care Physician', 'Interventional Pulmonologist',
        'Hepatology & Liver Transplant Physician', 'Inflammatory Bowel Disease (IBD) Specialist', 'Neuro-Intensivist', 'Stroke & Neurovascular Specialist',
        'Movement Disorders Neurologist', 'Neuromuscular Specialist', 'Headache & Migraine Specialist', 'Dermatosurgeon',
        'Paediatric Dermatologist', 'Trichologist (Medical)', 'Immunodermatologist', 'Nuclear Cardiologist',
        'Hyperbaric & Diving Medicine Physician', 'Palliative Oncology Specialist', 'Clinical Pharmacologist', 'Blood Bank & Transfusion Medicine Specialist',
        'Hospital Epidemiologist', 'Telemedicine Clinical Physician',
      ],
    },
    {
      fieldId: 'law-legal',
      sub: 'Corporate & Tax Law',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'law-legal'),
      items: [
        'Cross-Border M&A Counsel', 'Joint Venture & Alliance Lawyer', 'Startups & Angel Financing Counsel', 'Debt Restructuring & IBC Counsel',
        'Project Finance & Infrastructure Counsel', 'Energy & Power Regulatory Lawyer', 'Telecom & Spectrum Regulatory Counsel', 'Aviation & Aircraft Leasing Lawyer',
        'Shipping & Maritime Cargo Counsel', 'Insurance & Reinsurance Counsel', 'Real Estate & RERA Litigator', 'Land Acquisition & Title Counsel',
        'Franchise & Licensing Counsel', 'Commercial Arbitration Counsel', 'International Investment Treaty Arbitrator', 'Consumer & Class-Action Litigator',
        'White-Collar Crime & PMLA Counsel', 'Cybercrime & Digital Evidence Counsel', 'Election & Constitutional Writ Counsel', 'Service & Administrative Tribunal Lawyer',
        'Customs & Anti-Dumping Counsel', 'Transfer Pricing & Double Taxation Counsel', 'Charitable Trust & NGO Compliance Lawyer', 'Probate, Wills & Estate Planning Lawyer',
      ],
    },
    {
      fieldId: 'finance-investment',
      sub: 'Investment & Portfolio Management',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'finance-investment'),
      items: [
        'Small-Cap & Mid-Cap Equity Analyst', 'Large-Cap Value Equity Analyst', 'Quantamental Equity Analyst', 'Distressed Debt Analyst',
        'Municipal & State Bond Analyst', 'Securitisation & ABS/MBS Analyst', 'Convertible Bond Strategist', 'Global Macro Strategist',
        'Systematic CTA / Trend Strategist', 'Volatility & Dispersion Trader', 'Index Arbitrage Trader', 'ETF Portfolio Strategist',
        'Thematic & Sector Fund Manager', 'Sovereign Wealth Fund Analyst', 'Seed & Pre-Seed VC Investor', 'DeepTech Venture Investor',
        'ClimateTech Venture Investor', 'Secondary Private Equity Analyst', 'Infrastructure Debt Fund Manager', 'REIT & InvIT Structuring Specialist',
        'Microfinance Credit Risk Manager', 'Agri-Commodity Derivatives Analyst', 'Precious Metals & Bullion Trader', 'Carbon & Emissions Trader',
      ],
    },
    {
      fieldId: 'technology-computing',
      sub: 'Software & Systems Engineering',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'technology-computing'),
      items: [
        'React & Next.js Frontend Specialist', 'Angular Enterprise Frontend Engineer', 'Vue & Nuxt Frontend Engineer', 'WebGL & Three.js Graphics Engineer',
        'Node.js & TypeScript Backend Engineer', 'Go (Golang) Microservices Engineer', 'Rust Systems & Concurrency Engineer', 'Java Spring Boot Enterprise Engineer',
        'Python Django / FastAPI Backend Engineer', 'C# / .NET Core Cloud Engineer', 'GraphQL & Federation Architect', 'gRPC & High-Throughput Messaging Engineer',
        'Apache Kafka Streaming Engineer', 'PostgreSQL Performance Engineer', 'Redis & Distributed Caching Engineer', 'Elasticsearch & Vector DB Engineer',
        'Terraform & Multi-Cloud IaC Engineer', 'GitHub Actions & CI/CD Automation Engineer', 'Chaos Engineering & Resilience Lead', 'OpenTelemetry & APM Specialist',
        'WebRTC Real-Time Video/Audio Engineer', 'Payment Gateway Integration Engineer', 'UPI & NPCI Switch Engineer', 'Core Banking Systems Engineer',
      ],
    },
    {
      fieldId: 'engineering',
      sub: 'Electrical & Electronics (VLSI)',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'engineering'),
      items: [
        'Design for Testability (DFT) Engineer', 'Static Timing Analysis (STA) Engineer', 'Formal Verification Engineer', 'SoC Architecture Engineer',
        'Memory & SRAM Compiler Engineer', 'SerDes & High-Speed I/O Designer', 'PMIC (Power Management IC) Designer', 'MEMS Sensor Design Engineer',
        'Wafer Fab Lithography Engineer', 'Etch & Thin-Film Process Engineer', 'ATE (Automated Test Equipment) Engineer', 'Hardware Bring-Up & Board Validation Engineer',
        'BLDC & PMSM Motor Control Engineer', 'Solar Inverter Power Electronics Engineer', 'EV Onboard Charger (OBC) Engineer', 'DC Fast Charger Systems Engineer',
        'Traction & Railway Electrification Engineer', 'GIS Substation Protection Engineer', 'Microgrid Energy Management Engineer', 'Industrial Robotics Servo Engineer',
      ],
    },
    {
      fieldId: 'content-creation',
      sub: 'Video Content & Streaming',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'content-creation'),
      items: [
        'Automotive & EV Video Reviewer', 'BookTube & Literary Creator', 'True-Crime & Mystery Documentary Creator', 'History & Geopolitics Video Essayist',
        'Architecture & Interior Design Creator', 'Personal Productivity & Notion Creator', 'Coding & DevTutorial Creator', 'Design & Figma Tutorial Creator',
        'Art & Sketchbook Time-Lapse Creator', 'Music Production & Beatmaking Creator', 'Language Learning Video Creator', 'Exam Prep & Study-With-Me Creator',
        'DIY & Maker Engineering Creator', 'Gardening & Urban Farming Creator', 'Photography & Gear Review Creator', 'Movie & Cinema Analysis Creator',
        'Sports Commentary & Tactical Breakdown Creator', 'Chess & Strategy Streamer', 'Cozy & Variety Twitch Streamer', 'Podcast Clips & Micro-Content Strategist',
      ],
    },
    {
      fieldId: 'film-entertainment',
      sub: 'Post-Production, Editing & VFX',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'film-entertainment'),
      items: [
        'Music Video Editor', 'Sports Highlight & Documentary Editor', 'Sizzle Reel & Pitch Video Editor', 'Multicam Live Event Editor',
        '360° & VR Video Editor', 'DCP & Mastering Conform Artist', 'Foley Mixer & Sound Editor', 'ADR Recordist',
        'Dialogue Cleanup & Restoration Specialist', 'Creature & Muscle Rigging TD', 'Cloth & Hair Simulation TD', 'Crowd Simulation VFX Artist',
        'Virtual Environment Matte Painter', 'Motion Capture (MoCap) Cleanup Artist', 'Previs (Pre-Visualisation) Artist', 'Postvis Artist',
      ],
    },
    {
      fieldId: 'music-audio',
      sub: 'Music Production & Composition',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'music-audio'),
      items: [
        'Hindustani Classical Vocalist', 'Carnatic Classical Vocalist', 'Sitar / Sarod Concert Artist', 'Tabla & Classical Percussionist',
        'Acoustic & Electric Session Guitarist', 'Bass Guitar Session Musician', 'Jazz & Contemporary Pianist', 'Violin & String Ensemble Player',
        'Brass & Woodwind Session Player', 'Electronic Synthwave / Techno Producer', 'Lo-Fi & Ambient Beatmaker', 'Hip-Hop & Trap Producer',
        'A Cappella & Vocal Arranger', 'Choir & Ensemble Director', 'Live Looping Performer', 'Modular Synth Sound Designer',
      ],
    },
    {
      fieldId: 'education-training',
      sub: 'K–12 & Special Education',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'education-training'),
      items: [
        'History & Civics School Teacher', 'Geography School Teacher', 'Economics High School Teacher', 'Accountancy High School Teacher',
        'Business Studies High School Teacher', 'Computer Science & Python School Teacher', 'Psychology High School Teacher', 'Fine Arts & Craft School Teacher',
        'Music & Performing Arts School Teacher', 'Physical Education School Teacher', 'STEM & Robotics Lab Facilitator', 'Dyslexia & Literacy Interventionist',
        'Speech & Communication Support Educator', 'Gifted & Talented Program Coordinator', 'University Academic Advisor', 'Study Abroad & Scholarship Counsellor',
      ],
    },
    {
      fieldId: 'agriculture-food',
      sub: 'Agronomy & Agricultural Science',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'agriculture-food'),
      items: [
        'Precision Irrigation Specialist', 'Greenhouse & Polyhouse Manager', 'Mushroom Cultivation Specialist', 'Floriculture & Ornamental Plant Specialist',
        'Tea & Coffee Estate Agronomist', 'Spices & Plantation Crop Specialist', 'Organic Certification & NPOP Auditor', 'Biofertiliser & Biopesticide Scientist',
        'Grain Storage & Silo Operations Manager', 'Meat & Poultry Quality Technologist', 'Bakery & Confectionery R&D Technologist', 'Nutraceutical & Functional Food Scientist',
      ],
    },
    {
      fieldId: 'hospitality-tourism',
      sub: 'Hotel, Culinary & Restaurant Management',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'hospitality-tourism'),
      items: [
        'Banquet & Convention Sales Manager', 'Resort & Spa Wellness Director', 'Boutique Heritage Hotel Manager', 'Artisan Chocolatier',
        'Sourdough & Artisan Baker', 'Molecular Gastronomy Chef', 'Regional Indian Cuisine Chef', 'Airline In-Flight Catering Manager',
        'Wildlife & Safari Lodge Naturalist', 'Mountain & Trekking Expedition Leader', 'Scuba Diving & Water-Sports Instructor', 'Museum & Heritage Walking Tour Curator',
      ],
    },
    {
      fieldId: 'skilled-trades',
      sub: 'CNC Machining, Maritime & Craft',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'skilled-trades'),
      items: [
        '5-Axis CNC Aerospace Machinist', 'EDM & Wire-Cut Precision Operator', 'CMM Quality Inspection Technician', 'Sheet Metal Fabrication Specialist',
        'Industrial Hydraulics & Pneumatics Tech', 'Boiler & Steam Turbine Operator', 'Wind Turbine Blade & Nacelle Technician', 'Subsea ROV Pilot & Technician',
        'Commercial Diver (Offshore Inspection)', 'Marine Surveyor (Hull & Machinery)', 'Custom Cabinetmaker & Joiner', 'Stained Glass & Architectural Glass Artisan',
        'Handloom & Master Weaver', 'Block Printing & Natural Dye Artisan', 'Bespoke Tailoring & Savile-Style Cutter', 'Shoe & Leather Cordwainer',
        'Bookbinder & Paper Restorer', 'Piano Tuner & Acoustic Technician',
      ],
    },
    {
      fieldId: 'accounting-taxation',
      sub: 'Chartered & Cost Accountancy',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'accounting-taxation'),
      items: [
        'Bank Statutory Branch Auditor', 'Concurrent & Stock Auditor (Banking)', 'PSU & Government CAG Auditor', 'NGO & FCRA Compliance Auditor',
        'Real Estate RERA Auditor', 'Inventory & Manufacturing Cost Auditor', 'ERP Financial Systems Implementer', 'Virtual CFO for Startups',
        'M&A Tax Structuring Advisor', 'Customs & Foreign Trade Policy Consultant', 'SEZ & Export Incentives Specialist', 'Personal Wealth & HNI Tax Planner',
      ],
    },
    {
      fieldId: 'marketing-advertising',
      sub: 'Brand & Product Marketing',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'marketing-advertising'),
      items: [
        'B2B Demand Generation Manager', 'Account-Based Marketing (ABM) Lead', 'FMCG Brand Activation Manager', 'Luxury Brand Marketing Specialist',
        'Sports & Entertainment Sponsorship Marketer', 'Podcast & Audio Ad Buyer', 'Programmatic Display & CTV Buyer', 'WhatsApp & Conversational CRM Marketer',
        'Shopify & D2C Retention Specialist', 'B2B Customer Advocacy & Case-Study Lead', 'Podcast & PR Media Relations Manager', 'Event & Trade-Show Marketing Manager',
        'Art Director (Advertising Agency)', 'Creative Copy Chief (Advertising)', 'Media Planner & Buyer (TV/Print/OOH)', 'Shopper & Retail Trade Marketer',
      ],
    },
    {
      fieldId: 'gaming-esports',
      sub: 'Game Development & Design',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'gaming-esports'),
      items: [
        'Unreal Engine Blueprints Developer', 'Unity C# Mobile Game Developer', 'Godot Open-Source Game Developer', 'Multiplayer Netcode & Matchmaking Engineer',
        'Anti-Cheat & Game Security Engineer', 'LiveOps & In-Game Events Manager', 'Procedural Generation & Worldbuilding Tech Artist', 'VFX Particle Artist (Games)',
        'Cinematics & Cutscene Director (Games)', 'Motion Matching & Animation Programmer', 'Game Accessibility Specialist', 'Tabletop & Board Game Designer',
      ],
    },
    {
      fieldId: 'sports',
      sub: 'Professional Athletics & Coaching',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'sports'),
      items: [
        'Cricket Batting / Bowling Specialist Coach', 'Football Tactical & Set-Piece Coach', 'Tennis High-Performance Coach', 'Badminton National/Academy Coach',
        'Athletics Sprint & Track Coach', 'Swimming & Aquatics Coach', 'Boxing & Combat Sports Coach', 'Archery & Shooting Precision Coach',
        'Sports Biomechanics Lab Analyst', 'GPS & Athlete Load Monitoring Specialist', 'Anti-Doping Compliance Officer', 'Sports Turf & Pitch Curator',
      ],
    },
    {
      fieldId: 'fashion-beauty',
      sub: 'Fashion & Textile Design',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'fashion-beauty'),
      items: [
        'Knitwear & Sweater Designer', 'Denim & Wash Technologist', 'Activewear & Athleisure Designer', 'Lingerie & Intimate Apparel Designer',
        'Kidswear Designer', 'Luxury Handbag & Leather Goods Designer', 'Eyewear & Optical Frame Stylist', 'Natural Dye & Sustainable Textile Researcher',
        'Visual Merchandiser (Retail Flagship)', 'Fashion Forecaster & Trend Researcher', 'Fashion Archive & Vintage Archivist', 'Bridal & Trousseau Stylist',
      ],
    },
    {
      fieldId: 'government-public',
      sub: 'Public Policy & Legislative Research',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'government-public'),
      items: [
        'Digital Public Infrastructure (ONDC/UPI) Specialist', 'Urban Water & Sanitation Policy Analyst', 'Renewable Energy Grid Policy Advisor', 'Higher Education Policy Researcher',
        'Public Procurement & GeM Specialist', 'Trade & WTO Policy Analyst', 'Civic Tech Program Manager', 'Smart Cities Data & GIS Officer',
        'State Industrial Development Officer', 'Disaster Resilience & Early-Warning Planner',
      ],
    },
    {
      fieldId: 'emerging-future',
      sub: 'AI Alignment & Workflow Architecture',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'emerging-future'),
      items: [
        'Multi-Agent AI Systems Engineer', 'Synthetic Biology Automation Engineer', 'Brain-Computer Interface (BCI) Researcher', 'Quantum Error-Correction Scientist',
        'Fusion Energy Plasma Engineer', 'Solid-State Battery Electrochemist', 'Green Ammonia & Maritime Fuel Engineer', 'Orbital Manufacturing Systems Engineer',
        'Lunar / Planetary Robotics Engineer', 'Precision Fermentation Bioprocess Lead', 'Cultivated Meat Tissue Engineer', 'Carbon Mineralisation Geologist',
        'Ocean Alkalinity & Marine Carbon Scientist', 'AI Copyright & Provenance Specialist', 'Autonomous Drone Swarm Coordinator',
      ],
    },
    {
      fieldId: 'sales-bd',
      sub: 'Enterprise & B2B Sales',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'sales-bd'),
      items: [
        'Fintech & Banking Enterprise Sales Lead', 'Cloud Infrastructure Account Executive', 'Cybersecurity Solutions Sales Lead', 'Healthcare & MedTech Account Manager',
        'EdTech Institutional Partnerships Manager', 'Industrial B2B Equipment Sales Engineer', 'SaaS Mid-Market Closer', 'Strategic Alliances Director (GSI)',
        'Government & PSU Tender Bid Manager', 'Channel Partner Enablement Lead', 'Customer Onboarding & Implementation Lead', 'Technical Account Manager (TAM)',
      ],
    },
    {
      fieldId: 'real-estate',
      sub: 'Real Estate Investment & REITs',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'real-estate'),
      items: [
        'Industrial & Warehousing Leasing Specialist', 'Data Centre Real Estate Developer', 'Hospitality & Resort Asset Manager', 'Retail Mall Leasing & Tenant Mix Lead',
        'Affordable Housing Project Analyst', 'Green Building & EDGE Certification Consultant', 'Real Estate Mortgage & Housing Finance Analyst', 'Township Masterplan Coordinator',
      ],
    },
    {
      fieldId: 'environment-sustainability',
      sub: 'Climate & Environmental Science',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'environment-sustainability'),
      items: [
        'Urban Heat-Island & Microclimate Analyst', 'Plastic Circularity & EPR Compliance Lead', 'Industrial Effluent Treatment Specialist', 'Renewable PPA & Power Trading Analyst',
        'Offshore Wind Environmental Specialist', 'Mangrove & Coastal Restoration Scientist', 'Forest Carbon MRV (Monitoring) Specialist', 'Sustainable Packaging Lifecycle Analyst',
        'Zero-Liquid-Discharge (ZLD) Engineer', 'Environmental Acoustics & Noise Analyst',
      ],
    },
    {
      fieldId: 'aviation-aerospace',
      sub: 'Commercial Flying & ATC',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'aviation-aerospace'),
      items: [
        'Business Jet & Private Charter Pilot', 'Air Ambulance Medical Pilot', 'Aerial Photography & Survey Pilot', 'Simulator Flight Training Instructor',
        'Approach & Area Radar Air Traffic Controller', 'Aerodrome Tower Controller', 'Airline Crew Scheduling & Rostering Analyst', 'Aircraft Leasing & Asset Manager',
        'Aviation Dangerous Goods (DG) Specialist', 'MRO (Maintenance Repair Overhaul) Planner',
      ],
    },
    {
      fieldId: 'entrepreneurship',
      sub: 'App & SaaS Founders',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'entrepreneurship'),
      items: [
        'AI Micro-SaaS Founder', 'Vertical SaaS Founder (Healthcare/Legal)', 'Marketplace Platform Founder', 'Creator Economy Tooling Founder',
        'Hardware & IoT Product Founder', 'CleanTech & Solar Startup Founder', 'AgriTech Supply-Chain Founder', 'Logistics & Mobility Startup Founder',
        'FinOps & Expense Management Founder', 'Cybersecurity Startup Co-Founder', 'D2C Personal Care Brand Founder', 'D2C Specialty Coffee/Tea Founder',
      ],
    },
    {
      fieldId: 'freelancing-independent',
      sub: 'Independent Consulting & Research',
      meta: DOMAIN_CATALOG_DATA.find((d) => d.fieldId === 'freelancing-independent'),
      items: [
        'Freelance Notion & Operations Architect', 'Freelance Zapier / Make Automation Builder', 'Freelance Shopify & WooCommerce Developer', 'Freelance WordPress Performance Specialist',
        'Freelance Pitch Deck & Investor Designer', 'Freelance Technical SEO Auditor', 'Freelance Paid Media & Meta Ads Buyer', 'Freelance Podcast Launch Producer',
        'Independent Patent & Prior-Art Searcher', 'Independent Grant & Philanthropy Consultant', 'IndependentUX Audit & CRO Consultant', 'Freelance Localization & Subtitling Lead',
        'Independent Comic & Webtoon Artist', 'Independent Tabletop RPG Illustrator', 'Independent Botanical & Nature Photographer', 'Independent Documentary Producer',
      ],
    },
  ];

  for (const block of ADDITIONAL_DISCIPLINES) {
    const fId = block.fieldIdOverride || block.fieldId;
    for (const item of block.items) {
      addRecord(item, fId, block.sub, block.meta);
    }
  }

  return records;
}
