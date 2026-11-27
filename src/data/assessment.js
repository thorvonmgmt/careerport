export const TRAIT_LABELS = {
  analytical: 'Problem Solving & Analysis',
  creative: 'Creativity & Expression',
  people: 'People & Empathy',
  business: 'Business & Leadership',
  handsOn: 'Building & Execution',
  research: 'Research & Discovery',
};

export const QUESTIONS = [
  {
    id: 'interests',
    stage: '1 · Interests',
    prompt: 'What do you enjoy doing most?',
    hint: 'Pick one or more',
    multiSelect: true,
    options: [
      { label: 'Creating something', weights: { creative: 26, handsOn: 14 } },
      { label: 'Solving problems', weights: { analytical: 26, research: 12 } },
      { label: 'Understanding people', weights: { people: 26, research: 10 } },
      { label: 'Working with numbers', weights: { analytical: 24, business: 14 } },
      { label: 'Exploring new ideas', weights: { research: 22, creative: 16 } },
    ],
  },
  {
    id: 'strengths',
    stage: '2 · Strengths',
    prompt: 'What kind of work sounds interesting?',
    hint: 'Pick one or more',
    multiSelect: true,
    options: [
      { label: 'Building technology', weights: { analytical: 22, handsOn: 20 } },
      { label: 'Running a business', weights: { business: 26, people: 10 } },
      { label: 'Making videos or films', weights: { creative: 26, handsOn: 16 } },
      { label: 'Researching new things', weights: { research: 26, analytical: 12 } },
      { label: 'Helping people', weights: { people: 26, research: 8 } },
    ],
  },
  {
    id: 'work_pref',
    stage: '3 · Work preferences',
    prompt: 'How do you prefer to work?',
    hint: 'Pick one or more',
    multiSelect: true,
    options: [
      { label: 'With a creative team or studio', weights: { creative: 16, people: 16 } },
      { label: 'Independently or freelance', weights: { handsOn: 18, creative: 14, business: 10 } },
      { label: 'In a lab, hospital, or field', weights: { research: 20, handsOn: 14 } },
      { label: 'Leading projects or strategy', weights: { business: 22, people: 14 } },
    ],
  },
  {
    id: 'priorities',
    stage: '4 · Career priorities',
    prompt: 'What matters most in your future career?',
    hint: 'Pick one or more',
    multiSelect: true,
    options: [
      { label: 'High earning potential', weights: { business: 20, analytical: 16 } },
      { label: 'Creativity and freedom', weights: { creative: 24, handsOn: 12 } },
      { label: 'Stability', weights: { analytical: 14, research: 12 } },
      { label: 'Making an impact', weights: { people: 22, research: 16 } },
      { label: 'Building something of my own', weights: { business: 24, handsOn: 16, creative: 10 } },
    ],
  },
  {
    id: 'academic_bg',
    stage: '5 · Academic background',
    prompt: 'What are you studying right now?',
    hint: 'Optional — skip if not sure',
    multiSelect: false,
    options: [
      { label: 'Science — PCM (Math, Physics, Chemistry)', streamChoice: 'Science', scienceCombo: 'PCM', weights: { analytical: 10 } },
      { label: 'Science — PCB (Biology, Physics, Chemistry)', streamChoice: 'Science', scienceCombo: 'PCB', weights: { research: 10 } },
      { label: 'Science — PCMB (Math & Biology)', streamChoice: 'Science', scienceCombo: 'PCMB', weights: { analytical: 8, research: 8 } },
      { label: 'Commerce', streamChoice: 'Commerce', scienceCombo: 'Not required', weights: { business: 12 } },
      { label: 'Humanities / Arts', streamChoice: 'Humanities / Arts', scienceCombo: 'Not required', weights: { creative: 10, people: 10 } },
      { label: 'Skill-based / Portfolio-first', streamChoice: 'Vocational and Skill-Based', scienceCombo: 'Not required', weights: { handsOn: 12 } },
    ],
  },
];

export function evaluateAssessment(answers, careers) {
  const rawTraits = { analytical: 12, creative: 12, people: 12, business: 12, handsOn: 12, research: 12 };
  let userStream = null;
  let userCombo = 'Not required';

  QUESTIONS.forEach((q) => {
    const val = answers[q.id];
    const indices = Array.isArray(val) ? val : val !== undefined && val !== null ? [val] : [];

    indices.forEach((idx) => {
      const opt = q.options[idx];
      if (!opt) return;
      if (opt.streamChoice) userStream = opt.streamChoice;
      if (opt.scienceCombo) userCombo = opt.scienceCombo;

      Object.entries(opt.weights || {}).forEach(([k, v]) => {
        rawTraits[k] = (rawTraits[k] || 0) + v;
      });
    });
  });

  const maxVal = Math.max(...Object.values(rawTraits), 1);
  const normalizedTraits = {};
  Object.entries(rawTraits).forEach(([k, v]) => {
    normalizedTraits[k] = Math.min(100, Math.round((v / maxVal) * 96));
  });

  const traitKeys = Object.keys(TRAIT_LABELS);
  const topTraits = Object.entries(normalizedTraits)
    .sort((a, b) => b[1] - a[1])
    .map(([key, score]) => ({ key, label: TRAIT_LABELS[key], score }));

  const rankedCareers = careers
    .map((career) => {
      let dot = 0;
      let uMag = 0;
      let cMag = 0;
      const aligned = [];

      traitKeys.forEach((k) => {
        const u = normalizedTraits[k] || 0;
        const c = career.traits[k] || 0;
        dot += u * c;
        uMag += u * u;
        cMag += c * c;
        if (u >= 65 && c >= 70) aligned.push(TRAIT_LABELS[k]);
      });

      const sim = dot / (Math.sqrt(uMag) * Math.sqrt(cMag) || 1);
      const isStreamEligible = !userStream || career.academicEligibility.includes(userStream);
      const comboOk =
        !userStream ||
        career.scienceCombo === 'Not required' ||
        userCombo === 'PCMB' ||
        career.scienceCombo.includes(userCombo);

      const boost = userStream ? (isStreamEligible ? 0.04 : 0) + (comboOk ? 0.02 : 0) : 0.02;
      const matchPercent = Math.min(98, Math.max(58, Math.round((sim + boost) * 100)));

      const matchReasons = [];
      if (aligned.length > 0) {
        matchReasons.push(`Fits your ${aligned.slice(0, 2).join(' & ').toLowerCase()} focus`);
      }
      if (userStream) {
        matchReasons.push(isStreamEligible ? `Open from ${userStream}` : `Alternative route from ${userStream}`);
      }

      return {
        ...career,
        matchPercent,
        matchReasons,
      };
    })
    .sort((a, b) => b.matchPercent - a.matchPercent);

  return {
    userStream,
    userCombo,
    traits: normalizedTraits,
    topTraits,
    rankedCareers,
  };
}
