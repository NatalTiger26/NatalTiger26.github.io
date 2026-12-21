// News items, newest first. To add one, copy a line and edit it.
// date: shown as written. text: one sentence. href: optional link.
export type NewsItem = { date: string; text: string; href?: string };

export const news: NewsItem[] = [
  {
    date: 'Dec 2026',
    text: 'Presented "A Regression Gate for AI Agent Fleets" at the AI in Practice 2 Demo Day, Plaksha University.',
    href: '/research/regression-gate/',
  },
  {
    date: 'Dec 2026',
    text: 'Wrote up the ConfAI poster as a note: literature discovery with citation-grounded RAG.',
    href: '/notes/literature-discovery/',
  },
  {
    date: 'Nov 2026',
    text: 'Team talk on Mixture-of-Experts, "Deconstructing the Switchboard", Topics in Modern AI, Plaksha University.',
  },
  {
    date: 'Nov 2026',
    text: 'Started a project on detecting and fixing reasoning loops in small reasoning models.',
  },
  {
    date: 'Oct 2026',
    text: 'Poster at ConfAI 2026, Plaksha University: "Literature Discovery with Multi-Signal Ranking and Citation-Grounded RAG".',
    href: '/research/literature-discovery/',
  },
  {
    date: '2026',
    text: 'Started the MS in Artificial Intelligence at Plaksha University.',
  },
  {
    date: '2025',
    text: 'Attended the Nordita Winter School on Physics of Machine Learning and Machine Learning for Physics.',
  },
  {
    date: 'Feb 2025',
    text: 'NeurIPS Ariel Data Challenge 2024: ranked 359 of 1,152 on the final leaderboard.',
  },
  {
    date: 'Jun 2024',
    text: 'Graduated from IISER Mohali with a BS-MS in Physics and a minor in Data Science.',
  },
  {
    date: 'Feb 2024',
    text: 'Completed my master\'s thesis on many-body quantum chaos at the Raman Research Institute, Bangalore.',
  },
];
