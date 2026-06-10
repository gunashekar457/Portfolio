import { assetPath } from "@/lib/asset-path";

export type Skill = {
  name: string;
  level: number;
  note?: string;
};

export type SkillCategory = {
  label: string;
  summary: string;
  skills: Skill[];
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  type: string;
  engine: string;
  platform: string;
  timeframe: string;
  description: string;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  architecture: string[];
  optimizations: string[];
  lessons: string[];
  gallery: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
};

export type Experience = {
  company: string;
  role: string;
  location?: string;
  duration: string;
  summary: string;
  technologies: string[];
  responsibilities: string[];
  achievements: string[];
};

export const profile = {
  fullName: "Guna Sekhar Reddy Bakka",
  title: "Unity Developer | Gameplay Programmer | Game Developer",
  shortTitle: "Gameplay Programmer",
  tagline: "Building interactive experiences through code.",
  location: "Guntur, Andhra Pradesh, India",
  email: "gunashekarbakka@gmail.com",
  phone: "(+91) 9390947760",
  resumeUrl: assetPath("/resume/Guna-Sekhar-Reddy-Bakka-Resume.pdf"),
  linkedinUrl: "",
  githubUrl: "",
  portfolioUrl: "",
  highlights: [
    "Unity and C# gameplay systems",
    "Data-driven architecture",
    "Enemy AI and player mechanics",
    "Agile multidisciplinary game teams"
  ],
  about:
    "Passionate Unity Developer and Gameplay Programmer pursuing Game Programming at FutureGames, Warsaw. Experienced in designing modular gameplay systems in C#, including data-driven architectures, enemy AI behaviors, combat logic, and player mechanics.",
  careerGoal:
    "Seeking Game Developer roles where I can build polished gameplay systems, collaborate closely with designers, and keep improving as a gameplay programmer inside production-focused teams.",
  technicalBackground:
    "Hands-on experience across Unity production, C# gameplay scripting, object-oriented system design, version control, Scrum workflows, and academic game projects delivered with multidisciplinary teams.",
  experienceSummary:
    "Internship experience plus academic productions spanning Unity gameplay mechanics, tower defense systems, frog rescue progression loops, audio management, and Agile delivery.",
  yearsOfExperienceLabel: "Game development since 2020",
  availability: "Open to Game Developer and Gameplay Programmer roles"
};

export const skillCategories: SkillCategory[] = [
  {
    label: "Programming Languages",
    summary: "Core languages used for gameplay systems and tools.",
    skills: [
      { name: "C#", level: 92, note: "Primary Unity gameplay language" },
      { name: "C++", level: 68, note: "Engine-level programming foundation" },
      { name: "Java", level: 48, note: "General programming foundation" },
      { name: "Python", level: 46, note: "Scripting and automation familiarity" },
      { name: "JavaScript", level: 42, note: "Web and tooling familiarity" }
    ]
  },
  {
    label: "Game Engines",
    summary: "Engines and editor workflows for prototyping and production.",
    skills: [
      { name: "Unity", level: 94, note: "Gameplay systems, tools, demos" },
      { name: "Unreal Engine", level: 56, note: "Engine familiarity" },
      { name: "Godot", level: 38, note: "Exploratory engine familiarity" }
    ]
  },
  {
    label: "Game Development",
    summary: "Gameplay-focused systems from the resume and academic projects.",
    skills: [
      { name: "Gameplay Programming", level: 92 },
      { name: "AI Systems", level: 76 },
      { name: "Combat Logic", level: 78 },
      { name: "Player Mechanics", level: 84 },
      { name: "Physics Systems", level: 62 },
      { name: "Optimization", level: 64 },
      { name: "Multiplayer Networking", level: 40 }
    ]
  },
  {
    label: "Tools & Workflow",
    summary: "Production habits for team delivery and iteration.",
    skills: [
      { name: "Git", level: 84 },
      { name: "GitHub", level: 82 },
      { name: "Perforce", level: 62 },
      { name: "Jira", level: 76 },
      { name: "Visual Studio", level: 82 },
      { name: "Miro", level: 68 },
      { name: "Blender", level: 40 }
    ]
  }
];

export const experiences: Experience[] = [
  {
    company: "Secernate Games Private Limited",
    role: "Unity Developer Intern",
    duration: "Jul 2024 - Sep 2024",
    summary:
      "Collaborated inside a cross-functional Scrum team to deliver a complete game demo on schedule.",
    technologies: ["Unity", "C#", "Scrum", "Agile", "Gameplay Scripting"],
    responsibilities: [
      "Communicated daily with designers to translate gameplay requirements into working Unity implementations.",
      "Contributed to player mechanics and enemy behavior scripting in C#.",
      "Participated in sprint planning, daily stand-ups, and retrospectives."
    ],
    achievements: [
      "Helped deliver a complete playable game demo within the internship timeline.",
      "Strengthened agile workflow habits through production-style collaboration."
    ]
  }
];

export const projects: Project[] = [
  {
    slug: "greg-the-frog",
    name: "Greg the Frog",
    subtitle: "Frog rescue and collection gameplay systems",
    type: "GP1 Curriculum Project, FutureGames",
    engine: "Unity",
    platform: "PC / Web demo",
    timeframe: "FutureGames GP1",
    description:
      "A Unity curriculum project focused on rescue, follower attachment, checkpoints, lives, damage states, progression tracking, and audio transitions across multiple levels.",
    image: assetPath("/images/greg-the-frog.png"),
    demoUrl: "https://futuregames.itch.io/greg-the-frog",
    technologies: ["Unity", "C#", "GitHub", "Jira", "Miro", "Agile"],
    features: [
      "Frog rescue and collection systems",
      "Follower attachment and progression mechanics",
      "Checkpoints, player lives, damage, and death handling",
      "Data-driven frog type and rescue-stat management",
      "Audio manager for music transitions and gameplay sound effects"
    ],
    challenges: [
      "Keeping rescued followers synchronized with player progression without breaking level flow.",
      "Tracking rescue stats cleanly across multiple levels.",
      "Creating reliable checkpoints and life-state transitions for a polished player loop."
    ],
    architecture: [
      "Separated rescue data, progression state, and level events so systems could be extended independently.",
      "Used manager-style systems for frog types, rescue statistics, and audio transitions.",
      "Kept player-state transitions explicit for damage, death, respawn, and checkpoint recovery."
    ],
    optimizations: [
      "Reduced repeated level-state checks by centralizing progression tracking.",
      "Kept audio transitions event-driven to avoid unnecessary polling.",
      "Designed data containers so new frog variants could be configured with low code churn."
    ],
    lessons: [
      "Readable gameplay state makes designer iteration faster.",
      "Small feedback systems such as audio transitions can dramatically improve demo polish.",
      "Follower mechanics need predictable ownership and cleanup rules."
    ],
    gallery: [
      {
        src: assetPath("/images/greg-the-frog.png"),
        alt: "Stylized concept visual for Greg the Frog",
        caption: "Concept visual representing rescue, collection, and progression systems."
      }
    ]
  },
  {
    slug: "shaperfolk",
    name: "Shaperfolk",
    subtitle: "Modular data-driven tower defense framework",
    type: "GP2 Curriculum Project, FutureGames",
    engine: "Unity",
    platform: "Mobile game demo",
    timeframe: "FutureGames GP2",
    description:
      "A polished mobile tower defense project built around configurable tower stats, targeting modes, extensible combat behaviors, and tower fusion validation.",
    image: assetPath("/images/shaperfolk.png"),
    demoUrl: "https://futuregames.itch.io/shaperfolk",
    technologies: ["Unity", "C#", "Jira", "Agile", "Data-driven Design"],
    features: [
      "Configurable tower stats and targeting modes",
      "Projectile, melee, AOE, mortar, and status-effect attack systems",
      "Tower fusion system with validation logic",
      "Dynamic stat upgrades and scalable designer-facing tools",
      "Iterative testing for a polished mobile gameplay experience"
    ],
    challenges: [
      "Designing attack behavior abstractions that supported many tower types without duplicated logic.",
      "Validating tower fusion rules while preserving quick player feedback.",
      "Balancing configurability with predictable mobile performance."
    ],
    architecture: [
      "Built a modular tower framework with extensible combat behavior components.",
      "Used data-driven tower definitions for stats, targeting, and upgrade behavior.",
      "Kept fusion validation separate from stat application to make rules easier to test and tune."
    ],
    optimizations: [
      "Centralized targeting behavior to reduce repeated tower-specific checks.",
      "Designed attack modes around reusable components rather than one-off scripts.",
      "Improved iteration speed by exposing configurable values for designers."
    ],
    lessons: [
      "A small upfront architecture investment pays off quickly when designers need new tower variants.",
      "Validation logic should communicate failure states as clearly as success states.",
      "Mobile projects benefit from predictable update loops and reusable behavior modules."
    ],
    gallery: [
      {
        src: assetPath("/images/shaperfolk.png"),
        alt: "Stylized concept visual for Shaperfolk",
        caption: "Concept visual representing modular towers, fusion, and combat behavior."
      }
    ]
  }
];

export const education = [
  {
    school: "FutureGames",
    program: "Game Programming",
    location: "Warsaw, Poland",
    duration: "Sep 2025 - Dec 2027",
    details:
      "Current game programming degree focused on production-ready gameplay systems and multidisciplinary game projects."
  },
  {
    school: "Backstage Pass Institute of Technology and Gaming",
    program: "B.Sc. (Hons) in Computer Science & Game Development",
    location: "Hyderabad, India",
    duration: "Apr 2020 - Jun 2024",
    details:
      "Computer science and game development foundation covering programming, game production, and technical implementation."
  }
];

export const certifications: Array<{
  name: string;
  issuer: string;
  date: string;
}> = [];

export const github = {
  username: "",
  profileUrl: "",
  codingStats: [
    { label: "Primary Language", value: "C#" },
    { label: "Main Engine", value: "Unity" },
    { label: "Production Method", value: "Scrum / Agile" },
    { label: "Version Control", value: "GitHub / Perforce" }
  ],
  repositories: projects.map((project) => ({
    name: project.name,
    description: project.subtitle,
    technologies: project.technologies.slice(0, 4),
    url: project.githubUrl || project.demoUrl || ""
  }))
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" }
];
