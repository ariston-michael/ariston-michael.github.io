// Personal claims come exclusively from docs/ABOUT_ME.md.
export const githubUrl = "https://github.com/ariston-michael";
export const linkedInUrl = "https://www.linkedin.com/in/ariston-michael/";
export const email = "ariston.pmichael@gmail.com";
// Verified 2026-11-01: Drive metadata and signed-out Chrome viewer both confirmed this PDF.
export const resumeUrl =
  "https://drive.google.com/file/d/12eRwVk3GQKjr0FVYOY-IFkmr66rd0er_/view";
export type Project = {
  id: string;
  name: string;
  category: string;
  distinction: string;
  description: string;
  technologies: readonly string[];
  todo: string;
  repositoryUrl?: string;
  demo?: {
    /** Silent loop at /media/projects/<folder>/<name>.mp4 and .webm, plus poster.jpg. */
    clip: { src: string; poster: string; width: number; height: number; alt: string };
    /** Credit or disclosure that must stay visible beside the clip. */
    note?: string;
    link?: { href: string; label: string };
  };
  study?: {
    headline: string;
    overview: string;
    features: readonly { title: string; description: string }[];
    boundary: string;
  };
};
export const projects: readonly Project[] = [
  {
    id: "aircontrol",
    repositoryUrl: "https://github.com/ariston-michael/BearHacks-2026",
    name: "AirControl",
    demo: {
      clip: {
        src: "/media/projects/aircontrol/gestures",
        poster: "/media/projects/aircontrol/poster.jpg",
        width: 960,
        height: 540,
        alt: "Ariston raises both hands, then opens and closes one hand in front of a laptop running AirControl. Silent demo.",
      },
      link: { href: "https://youtu.be/0VTlIwGt77s", label: "Full video on YouTube" },
    },
    category: "Human–computer interaction",
    distinction: "BearHacks 2026 · Top 10",
    description:
      "Real-time gesture-based desktop control with six MVP gestures, MediaPipe hand tracking, and user/device calibration.",
    technologies: ["Electron", "MediaPipe", "TensorFlow", "nut-js"],
    todo: "Independent performance benchmarks remain unverified.",
    study: {
      headline: "A different way to interact.",
      overview:
        "AirControl is a real-time gesture control system using MediaPipe hand tracking for cursor navigation and desktop interaction. Six MVP gestures and user/device calibration support the interaction experience.",
      features: [
        {
          title: "Gesture interaction",
          description:
            "Six MVP gestures support cursor navigation and desktop interaction using Electron, MediaPipe, TensorFlow, and nut-js.",
        },
        {
          title: "Calibration",
          description:
            "User/device calibration addresses recognition and latency differences across hardware and allows recalibration when gesture accuracy degrades.",
        },
        {
          title: "Iteration through interaction data",
          description:
            "TensorFlow gesture-interaction data identified usability issues and informed more intuitive alternatives for two of the six gestures for future iterations.",
        },
      ],
      boundary:
        "AirControl placed in the top 10 at BearHacks 2026. The team’s video was published under the name AirFlow.",
    },
  },
  {
    id: "energy",
    repositoryUrl: "https://github.com/ariston-michael/Seneca-Energy-Hackathon",
    name: "GridIQ",
    demo: {
      clip: {
        src: "/media/projects/gridiq/walkthrough",
        poster: "/media/projects/gridiq/poster.jpg",
        width: 1280,
        height: 720,
        alt: "GridIQ filters facilities across Greater Toronto by minimum score, flies to the top-ranked hospital in Oakville, runs an Island Mode simulation, then orbits the 3D city model. Silent demo.",
      },
      note: "© Mapbox · © OpenStreetMap",
      link: { href: "https://gridiq-five.vercel.app/", label: "Explore GridIQ" },
    },
    category: "Energy & geospatial",
    distinction: "Seneca Energy Hackathon · Finalist",
    description:
      "GridIQ maps critical facilities across Greater Toronto and ranks potential microgrid sites by outage risk, solar potential and facility criticality.",
    technologies: ["Python", "React", "TypeScript", "ArcGIS Online"],
    todo: "Evaluation metrics remain unverified.",
    study: {
      headline: "Energy decisions, with spatial context.",
      overview:
        "GridIQ helps planners compare potential microgrid sites. Filter the map by minimum score or coverage, then explore the ten highest-ranked facilities.",
      features: [
        {
          title: "Facility assessment",
          description:
            "Python processes facility data to support GIS-based microgrid opportunity mapping.",
        },
        {
          title: "Microgrid recommendations",
          description:
            "The React/TypeScript dashboard displays calculated scores and highlights strong candidates for microgrid deployment.",
        },
        {
          title: "Risk ranking & mapping",
          description:
            "The Seneca Energy project used ArcGIS Online. The live GridIQ dashboard displays facility scores on a Mapbox map.",
        },
      ],
      boundary:
        "GridIQ was a finalist at the Seneca Energy Hackathon. The scores help identify sites to investigate for microgrid deployment.",
    },
  },
  {
    id: "fireguard",
    repositoryUrl: "https://github.com/ariston-michael/fireguard",
    name: "FireGuard XR",
    demo: {
      clip: {
        src: "/media/projects/fireguard-xr/walkthrough",
        poster: "/media/projects/fireguard-xr/walkthrough-poster.jpg",
        width: 1280,
        height: 720,
        alt: "FireGuard XR shows a high wildfire risk score, orbits a 3D simulation of fire spreading through low-poly trees, then shows a seven-day fire-risk forecast. Silent demo.",
      },
      note: "Sample weather data",
    },
    category: "Wildfire intelligence",
    distinction: "Full-stack project · February 2026",
    description:
      "A full-stack wildfire intelligence platform integrating 8+ external APIs for risk monitoring and AI-assisted analysis, with a 3D ember simulation.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Docker",
      "Three.js",
      "React Three Fiber",
    ],
    todo: "Public live demo: TODO verify.",
    study: {
      headline: "Wildfire intelligence, in context.",
      overview:
        "FireGuard XR is a full-stack wildfire intelligence platform using Python/FastAPI and React/TypeScript. Its resume-documented implementation combines risk monitoring, AI-assisted analysis, external data integrations, and a 3D wildfire simulation.",
      features: [
        {
          title: "External data integrations",
          description:
            "The platform integrates data from 8+ external APIs for wildfire risk monitoring and AI-assisted analysis. Individual providers are not named in the source resume.",
        },
        {
          title: "Full-stack implementation",
          description:
            "Python and FastAPI support the application alongside a React/TypeScript frontend. Docker is included in the verified project stack.",
        },
        {
          title: "Wind-driven ember simulation",
          description:
            "A 3D simulation built with Three.js and React Three Fiber models wind-driven ember movement and visualizes how fire risk spreads across an area.",
        },
      ],
      boundary:
        "Project dated February 2026 in the resume. API count, stack, and simulation scope are source-supported; the demo above runs the real app and risk model on sample weather data. Scientific validation, prediction accuracy, external provider names, and a public live demo are not verified.",
    },
  },
  {
    id: "chicken",
    name: "Chicken Shooter",
    demo: {
      clip: {
        src: "/media/projects/chicken-shooter/gameplay",
        poster: "/media/projects/chicken-shooter/poster.jpg",
        width: 1280,
        height: 720,
        alt: "Chicken Shooter gameplay: a ship launches from a space hangar, shoots waves of colorful chickens, clears the screen with a missile, then fights the boss King Clucksworth. Silent demo.",
      },
      note: "Roblox gameplay",
    },
    category: "Game development",
    distinction: "Built on Roblox",
    description:
      "A solo wave-based Roblox game with custom 3D assets, scoring, and multi-device controls.",
    technologies: ["Roblox", "3D assets", "Multi-device controls"],
    todo: "Public link: TODO verify.",
    study: {
      headline: "One player. Wave after wave.",
      overview:
        "Chicken Shooter is a Roblox game with solo wave-based play, custom 3D assets, scoring, and multi-device controls.",
      features: [
        {
          title: "Solo wave-based play",
          description: "Solo play is organized around waves.",
        },
        {
          title: "Custom 3D assets & scoring",
          description: "The game includes custom 3D assets and scoring.",
        },
        {
          title: "Multi-device controls",
          description:
            "Fly with a mouse, keyboard, gamepad or touchscreen.",
        },
      ],
      boundary:
        "The demo above is gameplay from the current version, recorded in Roblox Studio. A public game link and player numbers are not yet listed.",
    },
  },
];
export const skills = [
  {
    title: "Languages",
    items: [
      "Python",
      "C/C++",
      "TypeScript",
      "Java",
      "C#",
      "JavaScript",
      "SQL",
      "HTML",
      "CSS",
      "Bash",
    ],
  },
  {
    title: "Frameworks & libraries",
    items: ["React", "Node.js", "FastAPI", "Flask", "Django", ".NET", "Spring"],
  },
  {
    title: "ML & data",
    items: [
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Vertex AI",
      "Gemini API",
      "ResNet",
      "LLM prompting",
      "RAG",
      "Spatial data / GIS",
    ],
  },
  {
    title: "Databases & pipelines",
    items: [
      "PostgreSQL",
      "MySQL",
      "Firestore",
      "Google Sheets data pipelines",
      "Azure Data Studio",
    ],
  },
  {
    title: "Cloud & platforms",
    items: ["Firebase", "Google Cloud Platform", "AWS", "Docker", "Linux"],
  },
  {
    title: "Developer tools",
    items: ["Git", "GitHub", "Jupyter Notebook", "Postman"],
  },
] as const;

export type Experience = {
  organization: string;
  role: string;
  date: string | null;
  location?: string;
  details?: readonly string[];
  technologies?: readonly string[];
};
export const experience: readonly Experience[] = [
  {
    organization: "Spindle Strategy",
    role: "Software Engineering Intern",
    date: "Apr – Aug 2026",
    location: "Toronto, ON",
    details: [
      "Built a strategic planning web application on Google Cloud Platform, using Google Apps Script and JavaScript to automate a manual consulting process. Cut processing time and cost by roughly 20×, taking report generation from months to weeks.",
      "Created a three-report internal review workflow and refined Vertex AI outputs using historical reports, reviewer feedback, and prompt improvements. Redesigned the interface for clients and internal reviewers.",
    ],
    technologies: [
      "Google Cloud Platform",
      "Google Apps Script",
      "JavaScript",
      "Vertex AI",
    ],
  },
  { organization: "Sheridan College", role: "Peer Mentor", date: null },
  {
    organization: "Tennis Canada",
    role: "Court Control Lead",
    date: "2025 & 2026",
  },
  { organization: "GDG Sheridan", role: "Tech team involvement", date: null },
];

export const achievements = [
  {
    title: "Top 10",
    context: "BearHacks 2026",
    project: "AirControl",
    href: "/projects/aircontrol/",
  },
  {
    title: "Finalist",
    context: "Seneca Energy Hackathon",
    project: "GridIQ",
    href: "/projects/energy/",
  },
] as const;
