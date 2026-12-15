export const projectsData = [
  {
    "id": "ecogene-watch",
    "slug": "ecogene-watch",
    "title": "EcoGene Watch",
    "shortTitle": "EcoGene Watch",
    "status": "Academic team project",
    "description": "Visualise water-quality data across Karnataka. The team presented EcoGene Watch at the college Demo Day.",
    "implementation": "The map pairs each observation with a source and date. Next.js handlers validate requests with Zod. Residents can report local concerns through a separate form.",
    "lesson": "A station reading describes a place and time. It cannot establish whether water at a particular home is safe.",
    "limit": "Full village-level coverage for 2026–27 has not been verified.",
    "next": "Compare imported counts with district reports and mark missing areas on the map.",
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
    ],
    "challenge": "How can a reader distinguish a dated measurement from a claim about water quality today?"
  },
  {
    "id": "skillgraph",
    "slug": "skillgraph",
    "title": "SkillGraph",
    "shortTitle": "SkillGraph",
    "status": "Independent development project · Ongoing",
    "description": "Help students understand an algorithm by stepping through it.",
    "implementation": "The tutor retrieves documentation for a lesson. Students can explore supported JavaScript traces, practise with quizzes and revisit saved sessions.",
    "lesson": "A trace makes changes in program state visible. In binary search, the bounds show why half the remaining values can be skipped.",
    "limit": "The accuracy of generated explanations across topics is unverified.",
    "next": "Check traces and explanations against a small set of worked examples.",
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
    ],
    "challenge": "How can a student check a generated explanation against the running algorithm?"
  },
  {
    "id": "sustainable-bharat",
    "slug": "sustainable-bharat",
    "title": "Sustainable Bharat Supplier Intelligence",
    "shortTitle": "Sustainable Bharat Supplier Intelligence",
    "status": "Supplier intelligence prototype",
    "description": "Explore how sustainability indicators influence supplier comparisons.",
    "implementation": "The prototype uses synthetic profiles and evaluation records. FastAPI exposes database-backed results, and the schema keeps provenance alongside calculations.",
    "lesson": "A ranking depends on the chosen indicators. Changing their weights can change the result.",
    "limit": "The results have not been validated against real supplier performance.",
    "next": "Show how changing a single weight affects the ranking.",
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
    ],
    "challenge": "How much does a supplier ranking depend on the indicators chosen?"
  },
  {
    "id": "mithya-ai",
    "slug": "mithya-ai",
    "title": "Mithya AI",
    "shortTitle": "Mithya AI",
    "status": "Personal development project",
    "description": "Try different AI providers through one chat interface.",
    "implementation": "The server checks model choices against a free-model allowlist. The chat renders streamed replies and keeps conversation history locally.",
    "lesson": "Provider selection and message display can be handled separately, so the interface can stay consistent when models change.",
    "limit": "Reliability under provider outages and rate limits is unverified.",
    "next": "Test timeouts and show which provider handled each response.",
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
    ],
    "challenge": "How can the interface switch providers while keeping cost controls on the server?"
  },
  {
    "id": "routeless",
    "slug": "routeless",
    "title": "ROUTELESS",
    "shortTitle": "ROUTELESS",
    "status": "Transport simulation · Experimental",
    "description": "Explore how students might compare bus arrival times and crowding.",
    "implementation": "The simulator follows route coordinates, pauses at stops and updates passenger counts. The map displays simulated positions and the controls change playback speed.",
    "lesson": "Time spent at a stop changes later arrivals even if the bus travels at the same speed.",
    "limit": "The simulation does not establish accuracy on real bus routes.",
    "next": "Compare estimates with manually recorded arrival times on one route.",
    "technologies": [
      "Leaflet",
      "Simulated GPS"
    ],
    "githubUrl": "https://github.com/valarxdhn/prompt-battle",
    "demoUrl": null,
    "contribution": "Code implementation",
    "flow": [
      "Route simulator",
      "Stop and passenger events",
      "WebSocket updates",
      "Leaflet map"
    ],
    "challenge": "How does a longer stop affect the rest of a simulated journey?"
  },
  {
    "id": "dynamic-train-eta",
    "slug": "dynamic-train-eta",
    "title": "Dynamic Train ETA – Delay Prediction & Tracking",
    "shortTitle": "Dynamic Train ETA",
    "status": "Transport software",
    "description": "Estimate train arrival times from delays at earlier checkpoints.",
    "implementation": "The project description covers checkpoint tracking and segment estimates. The exact implementation has not been verified against source code.",
    "lesson": "A delay at one checkpoint may shrink or grow before the next stop.",
    "limit": "Prediction accuracy and live data integration are unverified.",
    "next": "Compare estimates with a baseline that carries the latest delay forward.",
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
    "description": "Let a driver find an EV charging port and choose a time slot.",
    "implementation": "VoltCharge includes station search, port selection, slot booking and a booking history.",
    "lesson": "Availability belongs to a particular port and time interval, not just a station.",
    "limit": "Concurrent booking behaviour and connections to physical chargers are unverified.",
    "next": "Test what happens when two requests target the same slot.",
    "technologies": [
      "JavaScript",
      "Full-Stack Web",
      "REST APIs",
      "Database Architecture"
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
    "description": "Bring campus event notices and registration details together.",
    "implementation": "CampusLoop separates student event discovery, organiser publishing and administrator moderation.",
    "lesson": "Each role needs a different set of actions on the same event record.",
    "limit": "Use across a campus and moderation at scale are unverified.",
    "next": "Test a full event lifecycle with separate accounts for each role.",
    "technologies": [
      "Supabase",
      "Full-Stack Web",
      "PostgreSQL",
      "Database Design"
    ],
    "githubUrl": "https://github.com/valarxdhn/CampusLoop-",
    "demoUrl": null,
    "contribution": "Code implementation"
  }
];
