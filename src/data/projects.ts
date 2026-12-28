// tone sets the label colour by relevance: 2 = most (cyan), 1 = middle (cobalt), 3 = least (purple)

export type Project = {
  title: string;
  category: string;
  tone: 0 | 1 | 2 | 3;
  inProgress?: boolean;
  description: string;
  topics: string[];
  tags: string[];
  post?: string;
  link?: string;
  media?: { src: string; alt: string; fit?: 'cover' | 'contain' };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Neural Scenario Orchestration',
    media: { src: 'media/driving.webm', alt: 'CARLA simulation of a car running a red light into the test vehicle' },
    featured: true,
    category: 'AUTONOMY',
    tone: 2,
    description:
      'Neural policies that stage safety-critical traffic for testing autonomous vehicles, learned from a constraint solver and transferred to the CARLA simulator.',
    topics: ['Robotics', 'ML'],
    tags: ['Imitation learning', 'DAgger', 'CARLA'],
  },
  {
    title: 'Bimanual Surgical Manipulation',
    media: { src: 'media/bimanual.webm', alt: 'Two simulated surgical arms moving a ring' },
    featured: true,
    category: 'ROBOTICS',
    tone: 2,
    description:
      'Led a team of 4 training two simulated surgical arms to pass a ring between them with reinforcement learning, compared against a motion planner.',
    topics: ['Robotics', 'ML'],
    tags: ['PPO', 'mjlab', 'dVRK'],
    link: 'https://github.com/FataNiazi/csc413-project',
  },
  {
    title: 'GuidoBot',
    media: { src: 'media/guidobot.webm', alt: 'A Franka arm using a drill to remove a wheel from a model car' },
    featured: true,
    category: 'ROBOTICS',
    tone: 2,
    description:
      'A real Franka Emika arm running a four-tire pitstop on a model car with a toy drill. We taught its poses in Franka’s own software, working within the arm’s kinematics and joint limits.',
    topics: ['Robotics'],
    tags: ['Franka Emika', 'Kinematics'],
  },
  {
    title: 'Italian COVID-19 Discourse',
    media: { src: 'media/italian.png', alt: 'Pre-processing steps: cleaning, tokenization, lemmatization and part-of-speech tagging' },
    category: 'DATA + NLP',
    tone: 1,
    description:
      'A team of 4 combining two Italian tweet corpora, about 1M tweets from earlier and later in the pandemic. We compared tokenization and lemmatization approaches and measured shifts in certainty language around vaccines.',
    topics: ['Data'],
    tags: ['Python', 'spaCy'],
    link: 'https://drive.google.com/drive/folders/1lunHm1NZZyysQw9KcWbxGVziLSu2vmey?usp=sharing',
  },
  {
    title: 'OpenQuizzer',
    link: 'https://github.com/UTSC-CSCC09-Programming-on-the-Web/project-open-quizzer',
    media: { src: 'media/openquizzer.png', alt: 'OpenQuizzer results for a web security question, with answer topics grouped by AI' },
    category: 'LANGUAGE',
    tone: 1,
    description:
      'Llama 3.3 clusters open-ended quiz answers into themes and grades them. Real-time rooms for 300 users.',
    topics: ['SWE'],
    tags: ['Angular', 'Express', 'Postgres'],
  },
  {
    title: 'RackHero',
    media: { src: 'media/rackhero.jpg', alt: 'RackHero map of bike racks across Toronto with filters' },
    link: 'https://experience.arcgis.com/experience/d09a721ff8834414af5582c0fb315250',
    category: 'MAPS',
    tone: 3,
    description:
      'Crowdsourced bike-parking map for Esri’s Student App Challenge, with hazard reports and shelter-aware routing.',
    topics: ['SWE', 'GIS'],
    tags: ['ArcGIS', 'Survey123'],
  },
  {
    title: 'Shuttle Score',
    media: { src: 'media/shuttle.mp4', alt: 'Animated demo of the badminton scorer on a watch', fit: 'contain' },
    category: 'WEARABLE',
    tone: 3,
    description:
      'A badminton scorer for my Galaxy Watch. Swipe, tap or turn the bezel to keep score between rallies, with no phone needed.',
    topics: ['SWE'],
    tags: ['JavaScript', 'Tizen'],
    link: 'https://github.com/HardikNarkhede/Shuttle-Score',
  },
  {
    title: 'UTM Urbanism Club Website',
    media: { src: 'media/urbanism.png', alt: 'Home page of the UTM Urbanism Club website' },
    category: 'URBANISM',
    tone: 3,
    description:
      'The site for a 400+ member club pushing for better transit and walkability. Our transit survey helped lead to the 126 Express route.',
    topics: ['SWE'],
    tags: ['Astro', 'TypeScript', 'Advocacy'],
    link: 'https://utmurbanism.ca',
  },
];
