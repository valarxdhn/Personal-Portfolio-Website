export const projectsData = [
  {
    "id": "ecogene-watch",
    "slug": "ecogene-watch",
    "preview": "EcoGene Watch homepage with Karnataka water information and local search",
    "title": "EcoGene Watch",
    "shortTitle": "EcoGene Watch",
    "status": "Academic team project",
    "description": "EcoGene Watch maps dated water-quality readings across Karnataka. Our team presented it at the college Demo Day.",
    "implementation": "The map pairs each observation with a source and date. Next.js handlers validate requests with Zod. Residents can report local concerns through a separate form.",
    "limit": "Full village-level coverage for 2026–27 has not been verified.",
    "technologies": [
      "Next.js",
      "React",
      "Supabase",
      "PostgreSQL",
      "AI integration"
    ],
    "githubUrl": "https://github.com/valarxdhn/Eco-gen",
    "demoUrl": "https://ecogene-watch.vercel.app/",
    "contribution": "Code implementation",
    "flow": [
      "Station records",
      "Supabase",
      "Next.js handlers",
      "Map and filters"
    ]
  },
  {
    "id": "skillgraph",
    "slug": "skillgraph",
    "preview": "SkillGraph concept atlas and its interactive computer science learning interface",
    "title": "SkillGraph",
    "shortTitle": "SkillGraph",
    "status": "Independent development project · Ongoing",
    "description": "SkillGraph lets students step through algorithms and check explanations against cited documentation.",
    "implementation": "The tutor retrieves documentation for a lesson. Students can explore supported JavaScript traces, practise with quizzes and revisit saved sessions.",
    "limit": "The accuracy of generated explanations across topics is unverified.",
    "technologies": [
      "Next.js",
      "React",
      "JavaScript",
      "AI APIs"
    ],
    "githubUrl": "https://github.com/valarxdhn/Skill-graph",
    "demoUrl": "https://skillgraph-gilt.vercel.app/",
    "contribution": "Code implementation",
    "flow": [
      "Student question",
      "Documentation retrieval",
      "Cited lesson",
      "Practice and review"
    ]
  },
  {
    "id": "sustainable-bharat",
    "slug": "sustainable-bharat",
    "title": "Sustainable Bharat Supplier Intelligence",
    "shortTitle": "Sustainable Bharat Supplier Intelligence",
    "status": "Supplier intelligence prototype",
    "description": "This prototype compares synthetic supplier profiles using sustainability indicators.",
    "implementation": "The prototype uses synthetic profiles and evaluation records. FastAPI exposes database-backed results, and the schema keeps provenance alongside calculations.",
    "limit": "The results have not been validated against real supplier performance.",
    "technologies": [
      "Python",
      "FastAPI",
      "SQLAlchemy"
    ],
    "githubUrl": "https://github.com/valarxdhn/prediction",
    "demoUrl": null,
    "contribution": "Code implementation",
    "flow": [
      "Supplier records",
      "PostgreSQL",
      "FastAPI",
      "Supplier dashboard"
    ]
  },
  {
    "id": "mithya-ai",
    "slug": "mithya-ai",
    "title": "Mithya AI",
    "shortTitle": "Mithya AI",
    "status": "Personal development project",
    "description": "Mithya AI brings several AI providers into a single streaming chat interface.",
    "implementation": "The server checks model choices against a free-model allowlist. The chat renders streamed replies and keeps conversation history locally.",
    "limit": "Reliability under provider outages and rate limits is unverified.",
    "technologies": [
      "Next.js",
      "React",
      "Tailwind CSS"
    ],
    "githubUrl": "https://github.com/valarxdhn/ChatBot",
    "demoUrl": null,
    "contribution": "Personal chatbot development and AI model integration",
    "flow": [
      "Chat composer",
      "Server router",
      "Model provider",
      "Streamed reply"
    ]
  },
  {
    "id": "dynamic-train-eta",
    "slug": "dynamic-train-eta",
    "title": "Dynamic Train ETA – Delay Prediction & Tracking",
    "shortTitle": "Dynamic Train ETA",
    "status": "Transport software",
    "description": "Dynamic Train ETA explores how delays at earlier checkpoints affect arrival estimates.",
    "limit": "Prediction accuracy and live data integration are unverified.",
    "technologies": [
      "Python",
      "Data Analysis",
      "Transit Analytics",
      "Algorithms"
    ],
    "githubUrl": null,
    "demoUrl": null,
    "contribution": "Code implementation"
  },
  {
    "id": "voltcharge",
    "slug": "voltcharge",
    "title": "VoltCharge – EV Charging Station Finder & Booking",
    "shortTitle": "VoltCharge",
    "status": "EV charging software",
    "description": "Drivers can find a charging station, select a port and book a time slot.",
    "limit": "Concurrent booking behaviour and connections to physical chargers are unverified.",
    "technologies": [
      "JavaScript",
      "Express",
      "Supabase"
    ],
    "githubUrl": "https://github.com/valarxdhn/SKILL-LAB-PROJECT-",
    "demoUrl": null,
    "contribution": "Code implementation"
  },
  {
    "id": "campusloop",
    "slug": "campusloop",
    "title": "CampusLoop – Campus Event & Activity Hub",
    "shortTitle": "CampusLoop",
    "status": "Student application",
    "description": "This browser-based prototype simulates event registration for students and event submission for organisers. It stores changes locally.",
    "limit": "Use across a campus and moderation at scale are unverified.",
    "technologies": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "localStorage"
    ],
    "githubUrl": "https://github.com/valarxdhn/CampusLoop-",
    "demoUrl": null,
    "contribution": "Code implementation"
  }
];
