/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} slug
 * @property {string} title
 * @property {string} shortTitle
 * @property {string} status
 * @property {string} description
 * @property {string} limit
 * @property {boolean} [draft]
 * @property {boolean} [featured]
 * @property {string} [highlight]
 * @property {string} [preview]
 * @property {string} [implementation]
 * @property {string} [contribution]
 * @property {string[]} technologies
 * @property {string[]} [flow]
 * @property {string | null} githubUrl
 * @property {string | null} demoUrl
 */

/** @type {Project[]} */
const projects = [
  {
    "id": "ecogene-watch",
    "slug": "ecogene-watch",
    "featured": true,
    "highlight": "Explore dated water readings across Karnataka.",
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
    "featured": true,
    "highlight": "Step through algorithms in JavaScript.",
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
    "featured": true,
    "highlight": "Compare suppliers using simulated sustainability data.",
    "title": "Sustainable Bharat Supplier Intelligence",
    "shortTitle": "Sustainable Bharat",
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
    "highlight": "Stream replies from multiple AI providers.",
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
    "draft": true,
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
    "demoUrl": null
  },
  {
    "id": "campusloop",
    "implementation": "Organisers submit an event and students register in the same browser. Local storage keeps the event list between visits on that device.",
    "flow": ["Event form", "Local storage", "Event list", "Registration"],
    "slug": "campusloop",
    "highlight": "Try event registration in a local prototype.",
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
    "demoUrl": null
  }
];

export const projectsData = projects.filter(project => !project.draft);
