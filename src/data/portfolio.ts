export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Computer Vision & IoT'
  | 'Machine Learning'
  | 'Data Analytics'
  | 'Automation';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  githubUrl?: string;
  badge?: string;
  description: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  visualType: 'weedbot' | 'zapier' | 'powerbi' | 'cropyield' | 'signglove';
  architectureDetails?: {
    overview: string;
    pipeline: { stage: string; spec: string }[];
    hardwareComponents: string[];
    impact: string;
  };
}

export interface SkillCategory {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  skills: string[];
}

export interface CredentialItem {
  id: string;
  badge: string;
  type: 'patent' | 'paper';
  title: string;
  organization: string;
  identifierLabel: string;
  identifierValue: string;
  meta: string;
  ctaLabel: string;
  url: string;
}

export const PROFILE = {
  name: 'Sai Badgujar',
  shortName: 'Sai',
  status: 'Open to AI / ML & Data Science Roles',
  roles: [
    'AI & Data Science Engineer',
    'Computer Vision & Deep Learning',
    'Data Analytics & Automation',
  ],
  tagline:
    'Building practical, socially impactful AI systems—from autonomous precision-agriculture robotics to real-time analytics and workflow automation.',
  bio: 'AI and Data Science engineering student with hands-on machine learning, deep learning, and Python analytics experience, focused on building practical, socially impactful solutions that bridge intelligent software with real-world hardware and decision-making.',
  photoUrl: '/Photo1.jpeg',
  email: 'saibadgujar2004@gmail.com',
  phone: '+91 8275767880',
  phoneHref: 'tel:+918275767880',
  linkedin: 'https://www.linkedin.com/in/sai-badgujar-b77a852b7/',
  github: 'https://github.com/saibadgujar69',
  location: 'Maharashtra, India',
};

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_METRICS = [
  { value: 8.83, suffix: '', label: 'B.E. SGPA', decimals: 2 },
  { value: 1, suffix: '', label: 'Granted Patent', decimals: 0 },
  { value: 1, suffix: '', label: 'Published Paper', decimals: 0 },
];

export const BENTO_STATS = [
  { value: 95, suffix: '%', label: 'Model Accuracy', detail: 'YOLOv8 Inference' },
  { value: 89, suffix: '%', label: 'Object mAP', detail: 'Field Validation' },
  { value: 1300, suffix: '+', label: 'Custom Dataset', detail: 'Annotated Field Frames' },
  { value: 2, suffix: '', label: 'Internships', detail: 'AI/ML & Data Analytics' },
];

export const EDUCATION = {
  degree: 'B.E. in Artificial Intelligence & Data Science',
  institution: "SNJB's Late Sau. K. B. Jain College of Engineering, Chandwad (SPPU)",
  period: '2022 – 2026',
  sgpa: '8.83 / 10',
  focusAreas: [
    'Deep Learning & Computer Vision',
    'Statistical Modeling & EDA',
    'Embedded AI & Robotics',
    'Generative AI & Agentic Systems',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'paarsh',
    role: 'Data Analyst Intern',
    company: 'Paarsh Infotech Pvt. Ltd.',
    period: 'Jan 2026 – June 2026',
    badge: 'Data Analytics & BI',
    summary:
      'Transforming multi-source operational and social-impact datasets into executive dashboards and ethical decision intelligence.',
    highlights: [
      'Collected, cleaned, and organized data from multiple sources for accuracy and consistency.',
      'Performed exploratory data analysis (EDA) to uncover trends, patterns, and outliers.',
      'Built interactive dashboards and visual reports in Excel and Power BI for non-technical stakeholders.',
      'Analyzed program, beneficiary, donation, and operational data to drive decisions and delivered concise ethical analytical reports.',
    ],
    stack: ['Power BI', 'Excel', 'Python', 'EDA', 'DAX', 'Data Cleaning'],
  },
  {
    id: 'sumago',
    role: 'AI/ML and Data Science Intern',
    company: 'SUMAGO Infotech Pvt. Ltd., Nashik',
    period: 'Jan 2025 – Feb 2025 · 6 Weeks',
    badge: 'Machine Learning & Python',
    summary:
      'End-to-end machine learning modeling across diverse domain datasets paired with interactive visual analytics.',
    highlights: [
      'Cleaned, preprocessed, and analyzed real-world datasets (agriculture, housing, pricing, social networking) using Python and EDA.',
      'Built and evaluated supervised & unsupervised ML models in Scikit-learn (Regression, KNN, SVM, Decision Trees, K-Means Clustering).',
      'Designed interactive Power BI dashboards and visual reports for data-driven decision-making.',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Power BI', 'Supervised & Unsupervised ML'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Computer Vision & IoT',
  'Machine Learning',
  'Data Analytics',
  'Automation',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'weedbot',
    title: 'AI-Based Weed Detection and Elimination System',
    subtitle: 'Autonomous Precision-Agriculture Rover',
    category: 'Computer Vision & IoT',
    featured: true,
    githubUrl: 'https://github.com/saibadgujar69/weedbot-ai-weed-detection-rover',
    badge: 'Flagship · Patented Hardware',
    description:
      'YOLOv8-based weed detection system trained on a self-collected dataset of 1,300 images, achieving 95% accuracy and 89% mAP. Integrated into an autonomous rover for real-time weed detection and elimination, reducing manual labour and herbicide usage.',
    metrics: [
      { label: 'Accuracy', value: '95%' },
      { label: 'mAP@0.5', value: '89%' },
      { label: 'Dataset', value: '1,300 imgs' },
    ],
    tags: ['YOLOv8', 'Deep Learning', 'Computer Vision', 'Python', 'TensorFlow', 'IoT'],
    visualType: 'weedbot',
  },
  {
    id: 'zapier-resume',
    title: 'Resume-Based Email Alert Automation',
    subtitle: 'Intelligent Opportunity Screening Pipeline',
    category: 'Automation',
    githubUrl: 'https://github.com/saibadgujar69/zapier-gmail-whatsapp-resume-agent',
    description:
      'Zapier automation that scans incoming emails against an uploaded resume to detect relevant matches and triggers real-time WhatsApp alerts for important opportunities.',
    metrics: [
      { label: 'Trigger', value: 'Real-Time' },
      { label: 'Channel', value: 'WhatsApp' },
    ],
    tags: ['Zapier', 'Workflow Automation', 'API Integration', 'Gmail', 'WhatsApp'],
    visualType: 'zapier',
  },
  {
    id: 'food-ngo-bi',
    title: 'Food Donation & NGO Operations Analytics (Power BI)',
    subtitle: 'Multi-City Redistribution Command Suite',
    category: 'Data Analytics',
    githubUrl: 'https://github.com/saibadgujar69/food-donation-ngo-powerbi-dashboard',
    description:
      'Interactive Power BI dashboard suite for a multi-city NGO food-redistribution platform connecting restaurants, NGOs, and volunteers, tracking end-to-end donation workflows, pickup density, and delivery status.',
    metrics: [
      { label: 'Scope', value: 'Multi-City' },
      { label: 'Engine', value: 'DAX + BI' },
    ],
    tags: ['Power BI', 'DAX', 'Data Modeling', 'Data Visualization'],
    visualType: 'powerbi',
  },
  {
    id: 'crop-yield',
    title: 'Crop Yield Prediction System',
    subtitle: 'Multi-Model Agro-Environmental Forecasting',
    category: 'Machine Learning',
    githubUrl: 'https://github.com/saibadgujar69/crop-prediction-ml-models',
    description:
      'Machine learning system using environmental and soil data to predict suitable crops and market prices, training Decision Tree, SVM, and KNN models with Python visualizations.',
    metrics: [
      { label: 'Models', value: 'DT · SVM · KNN' },
      { label: 'Inputs', value: 'Soil & Climate' },
    ],
    tags: ['Machine Learning', 'Scikit-learn', 'EDA', 'Python', 'Data Visualization'],
    visualType: 'cropyield',
  },
  {
    id: 'sign-glove',
    title: 'Sign Language to Speech Converter Glove',
    subtitle: 'Assistive Wearable Embedded System',
    category: 'Computer Vision & IoT',
    badge: 'Hardware & Embedded Systems',
    description:
      'Arduino-based assistive glove using flex sensors to translate hand gestures into real-time speech via a speaker, improving communication accessibility.',
    metrics: [
      { label: 'Controller', value: 'Arduino' },
      { label: 'Output', value: 'Real-Time Speech' },
    ],
    tags: ['Arduino', 'Flex Sensors', 'Embedded Systems', 'Assistive Tech'],
    visualType: 'signglove',
    architectureDetails: {
      overview:
        'A low-latency wearable assistive prototype that maps continuous finger bend resistance vectors to discrete sign vocabulary and synthesizes audible speech on-device without requiring an external cloud connection.',
      pipeline: [
        {
          stage: '01 · Flex Sensor Array',
          spec: '5 finger-mounted variable-resistance flex sensors wired in voltage-divider circuits capture continuous analog bend angles.',
        },
        {
          stage: '02 · Signal Conditioning & ADC',
          spec: 'Arduino Uno / Nano samples 10-bit ADC channels with moving-average smoothing and calibrated rest/flex thresholds.',
        },
        {
          stage: '03 · Gesture Classification Engine',
          spec: 'Multi-axis finger-state lookup & tolerance-band matcher classifies common emergency, greeting, and daily communication signs.',
        },
        {
          stage: '04 · Audio Synthesis & Speaker Output',
          spec: 'Mapped gesture ID triggers pre-recorded or TTS voice playback through an amplified speaker module for instant verbal communication.',
        },
      ],
      hardwareComponents: [
        'Arduino Microcontroller (ATmega328P)',
        '5× 2.2" Flex Bend Sensors + Precision Resistors',
        'DFPlayer / Audio Output Module & Mini Speaker',
        'Ergonomic Breathable Glove Chassis & Li-ion Power',
      ],
      impact:
        'Designed as an affordable, portable communication bridge for speech- and hearing-impaired individuals in everyday and clinical environments.',
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    shortLabel: 'Languages',
    description: 'Core languages for analytical pipelines, databases, and web interfaces.',
    skills: ['Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'libraries',
    name: 'Libraries & Frameworks',
    shortLabel: 'Frameworks',
    description: 'Production scientific computing, deep learning, transformers, and API stacks.',
    skills: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'Hugging Face Transformers',
      'FastAPI',
      'REST APIs',
    ],
  },
  {
    id: 'ml-ai',
    name: 'Machine Learning & AI',
    shortLabel: 'ML & GenAI',
    description: 'Classical algorithms paired with modern RAG, vector search, and agentic workflows.',
    skills: [
      'Linear & Logistic Regression',
      'Decision Trees',
      'Random Forest',
      'SVM',
      'K-Means Clustering',
      'KNN',
      'NLP',
      'Generative AI',
      'Prompt Engineering',
      'Vector Databases',
      'RAG',
      'Agentic AI',
    ],
  },
  {
    id: 'analytics',
    name: 'Data Analytics',
    shortLabel: 'Analytics',
    description: 'End-to-end statistical exploration, feature crafting, and executive storytelling.',
    skills: [
      'Data Cleaning',
      'Data Preprocessing',
      'EDA',
      'Feature Engineering',
      'Statistical Analysis',
      'Data Visualization',
    ],
  },
  {
    id: 'cv-dl',
    name: 'Computer Vision & Deep Learning',
    shortLabel: 'Vision & DL',
    description: 'Custom dataset curation, neural architectures, and real-time edge object detection.',
    skills: [
      'Image Processing',
      'CNN',
      'ANN',
      'RNN',
      'LSTM',
      'Dataset Annotation',
      'Object Detection',
    ],
  },
  {
    id: 'platforms',
    name: 'Platforms & Tools',
    shortLabel: 'Platforms',
    description: 'Cloud, containerization, BI suites, and reproducible experimentation environments.',
    skills: [
      'Google Colab',
      'Jupyter Notebook',
      'Power BI',
      'Git',
      'ML & DS Workflows',
      'AWS',
      'Docker',
      'Excel',
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'Python',
  'YOLOv8',
  'PyTorch',
  'TensorFlow',
  'Scikit-learn',
  'Hugging Face',
  'FastAPI',
  'Power BI',
  'SQL',
  'RAG',
  'Agentic AI',
];

export const MARQUEE_ROW_TWO = [
  'Computer Vision',
  'Pandas',
  'NumPy',
  'Docker',
  'AWS',
  'Vector Databases',
  'Generative AI',
  'DAX',
  'Zapier',
  'Arduino IoT',
  'Git',
];

export const VERIFIED_CREDENTIALS: CredentialItem[] = [
  {
    id: 'patent',
    badge: 'GRANTED PATENT',
    type: 'patent',
    title: 'Robotic Weeding Machine',
    organization: 'Government of India Registered Design Patent',
    identifierLabel: 'Design No.',
    identifierValue: '504189-001',
    meta: 'Class 15-03 · Issued July 21, 2026',
    ctaLabel: 'View Patent Certificate',
    url: 'https://drive.google.com/file/d/10INV-HoFuPoyYmTr2hSgA_N3A4tviOu-/view',
  },
  {
    id: 'paper',
    badge: 'PUBLISHED PAPER',
    type: 'paper',
    title:
      'Design And Implementation of An Embedded CNN based Weed Detection and Mechanical Weed Elimination Rover',
    organization: 'Published Research Paper · IJARCCE',
    identifierLabel: 'DOI',
    identifierValue: '10.17148/IJARCCE.2026.155268',
    meta: 'Vol. 15, Issue 5, May 2026',
    ctaLabel: 'Read Published Paper',
    url: 'https://drive.google.com/file/d/1veIY7yphn7HHIxdQ5qjSBcz_wbN8W5C5/view',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel',
    tag: 'NPTEL · ELITE',
    title: 'NPTEL Elite Certifications',
    issuer: 'IIT / NPTEL Online Certification',
    items: [
      { label: 'Introduction to Machine Learning', score: '77%' },
      { label: 'Introduction to Internet of Things', score: '75%' },
      { label: 'Python for Data Science', score: '70%' },
    ],
  },
  {
    id: 'cdac-drone',
    tag: '5-DAY BOOTCAMP',
    title: 'Drone Training & Assembly Bootcamp',
    issuer: 'CDAC, Pune',
    description:
      'Hands-on training covering UAV architecture, flight controller hardware integration, safety protocols, telemetry calibration, and live flying practice.',
  },
  {
    id: 'xrone-drone',
    tag: '4-DAY WORKSHOP',
    title: 'Drone Technology Workshop',
    issuer: 'Xrone Tech Pvt. Ltd., Nashik',
    description:
      'Intensive practical workshop focused on multi-rotor drone assembly, propulsion & avionics hardware components, and supervised flight operations.',
  },
];
