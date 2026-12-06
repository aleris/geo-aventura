// Subjects on the landing page. Each milestone id is the year-month its learning material was added.
export const DOMAINS = [
  {
    id: 'geografie', title: 'Geografie', emoji: '🌍', color: '#22d3ee',
    tagline: 'Universul, Sistemul Solar, Terra, globul și harta',
    milestones: [
      { id: '2026-11', summary: 'Universul, Sistemul Solar, Terra, globul și harta' },
    ],
  },
  {
    id: 'biologie', title: 'Biologie', emoji: '🧬', color: '#34d399',
    tagline: 'Laboratorul, investigarea mediului, bacterii și protiste',
    milestones: [
      { id: '2026-12', summary: 'Laboratorul de biologie, metode de investigare, Regnul Monera (bacteriile), Regnul Protista (euglena, amiba, parameciul)' },
    ],
  },
  {
    id: 'engleza', title: 'Engleză', emoji: '🇬🇧', color: '#a78bfa',
    tagline: 'Present Perfect Simple și Present Perfect Continuous',
    milestones: [
      { id: '2026-12', summary: 'Present Perfect Simple și Present Perfect Continuous: formă, folosire, diferențe și un text de lectură' },
    ],
  },
];

const MONTH = new Intl.DateTimeFormat('ro-RO', { month: 'long', year: 'numeric', timeZone: 'UTC' });

// '2026-12' → 'Decembrie 2026'
export function milestoneLabel(id) {
  const [year, month] = id.split('-').map(Number);
  const text = MONTH.format(Date.UTC(year, month - 1));
  return text[0].toUpperCase() + text.slice(1);
}
