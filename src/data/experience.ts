// Newest first. tone: 2 = cyan, 1 = cobalt, 3 = light purple

export type Job = {
  role: string;
  org: string;
  dates: string;
  tone: 1 | 2 | 3;
  description: string;
  tags: string[];
  media?: { src: string; alt: string };
};

export const experience: Job[] = [
  {
    role: 'Machine Learning Researcher',
    media: { src: 'media/dvrk.jpg', alt: 'A da Vinci Research Kit arm set up for a block pushing task' },
    org: 'MEDCVR Lab, University of Toronto',
    dates: 'May 2026 – now',
    tone: 2,
    description:
      'Representation learning and sim-to-real reinforcement learning for surgical manipulation on the dVRK. Ablation studies, data curation, and a training pipeline migration to mjlab.',
    tags: ['PyTorch', 'ROS', 'MuJoCo'],
  },
  {
    role: 'Data Analyst',
    media: { src: 'media/deighton.jpg', alt: 'A desk with a laptop and monitor during onboarding at Deighton' },
    org: 'Deighton Associates',
    dates: 'May 2024 – May 2025',
    tone: 1,
    description:
      'ETL work that made data workflows 5× faster for 6 state DOTs, pavement deterioration models, and ArcGIS sync for 600+ field staff.',
    tags: ['Python', 'MSSQL', 'ArcGIS', 'C#'],
  },
];
