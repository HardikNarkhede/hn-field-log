export const site = {
  name: 'Hardik Narkhede',
  title: 'Hardik Narkhede Field Log',
  description:
    'Machine learning for robots: surgical manipulation on the dVRK, driving policies for testing autonomous vehicles and more!',
  version: 'FIELD LOG',

  hero: {
    eyebrow: 'Machine Learning Researcher @ MEDCVR Lab at UofT',
    first: 'Hardik',
    last: 'Narkhede',
    lede: 'Machine learning for robots: surgical manipulation on the dVRK, driving policies for testing autonomous vehicles and more!',
    tags: [
      { label: 'Robot learning', tone: 2 },
      { label: 'Sim-to-real', tone: 1 },
      { label: 'Autonomous systems', tone: 3 },
    ],
  },

  footer: {
    heading: 'Say hi :)',
    text: 'Happy to talk robots, transit maps, IEM tuning, or the fastest line through a touge.',
    place: '43.65°N 79.38°W · TORONTO, ON',
  },

  socials: [
    { label: 'Email', icon: 'email', href: 'mailto:hardikn2010@gmail.com' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/HardikNarkhede' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/hardik-narkhede' },
  ],

  nav: [
    { label: 'All Projects', href: 'projects/' },
  ],
} as const;
