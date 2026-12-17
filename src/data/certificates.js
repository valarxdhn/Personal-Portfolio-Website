/**
 * @typedef {Object} Certificate
 * @property {string} id
 * @property {string} title
 * @property {string} issuer
 * @property {string} category
 * @property {string} issueDate
 * @property {string} description
 * @property {string} type
 * @property {string | null} completionDate
 * @property {string | null} credentialId
 * @property {string | null} verificationUrl
 * @property {string[]} skills
 * @property {string} fileUrl
 * @property {string} previewUrl
 * @property {boolean} featured
 */

/** @type {Certificate[]} */
export const certificatesData = [
  {
    id: "infosys-java-foundation",
    title: "Java Foundation Certification",
    issuer: "Infosys Springboard",
    category: "Technical Certifications",
    issueDate: "December 16, 2026",
    completionDate: "December 16, 2026",
    credentialId: null,
    verificationUrl: "https://verify.onwingspan.com",
    description: "Certificate of achievement for completing Java Foundation Certification.",
    skills: ["Java"],
    fileUrl: "/certificates/technical/infosys-java-foundation.pdf",
    previewUrl: "/certificates/previews/infosys-java-foundation.png",
    type: "Certification",
    featured: true,
  },
  {
    id: "infosys-java-fundamentals",
    title: "Java Programming Fundamentals",
    issuer: "Infosys Springboard",
    category: "Technical Certifications",
    issueDate: "November 15, 2026",
    completionDate: "November 12, 2026",
    credentialId: null,
    verificationUrl: "https://verify.onwingspan.com",
    description:
      "Enterprise digital training curriculum covering core Java syntax, control structures, object-oriented programming principles, and computational problem solving.",
    skills: ["Java", "OOP Fundamentals", "Control Structures", "Software Foundations"],
    fileUrl: "/certificates/technical/infosys-java-programming-fundamentals.pdf",
    previewUrl: "/certificates/previews/infosys-java-programming-fundamentals.webp",
    type: "Course Completion",
    featured: true,
  },
  {
    id: "icrics-2026-research-paper",
    title: "AI-Powered Rural Student Dropout Early Warning System",
    issuer: "Srinivas Institute of Technology (ICRICS 2026)",
    category: "Research & Academic Events",
    issueDate: "May 11–12, 2026",
    completionDate: "May 11–12, 2026",
    credentialId: null,
    verificationUrl: null,
    description:
      "Presented a paper titled 'AI-Powered Rural Student Dropout Early Warning System with Explainable Predictions, SMS Alerts, and Government Scheme Recommendations' at the Two Days International Conference on Recent Innovation in Computer Science (ICRICS 2026).",
    skills: ["Applied AI / ML", "Predictive Analytics", "Presentation", "Academic Research"],
    fileUrl: "/certificates/academic/icrics-2026-research-paper-presentation.pdf",
    previewUrl: "/certificates/previews/icrics-2026-research-paper-presentation.webp",
    type: "Research Presentation",
    featured: true,
  },
  {
    id: "codechef-python-programming",
    title: "Learn Python Programming",
    issuer: "CodeChef",
    category: "Programming & Development",
    issueDate: "April 20, 2026",
    completionDate: "April 20, 2026",
    credentialId: "ab10ad3",
    verificationUrl: "https://www.codechef.com/certificates/verify",
    description:
      "Completed structured lessons and coding projects covering Python syntax, data types, control flow, functions, and algorithmic logic.",
    skills: ["Python", "Algorithms", "Problem Solving", "Scripting"],
    fileUrl: "/certificates/technical/codechef-python-programming-ab10ad3.pdf",
    previewUrl: "/certificates/previews/codechef-python-programming-ab10ad3.webp",
    type: "Course Completion",
    featured: true,
  },
  {
    id: "codechef-java-oop",
    title: "Object Oriented Programming with Java",
    issuer: "CodeChef",
    category: "Programming & Development",
    issueDate: "November 7, 2026",
    completionDate: "November 7, 2026",
    credentialId: "df72490",
    verificationUrl: "https://www.codechef.com/certificates/verify",
    description:
      "Completed focused coursework and practical projects on object-oriented programming in Java, including encapsulation, inheritance, polymorphism, and class design.",
    skills: ["Java", "OOP", "Encapsulation & Inheritance", "Software Architecture"],
    fileUrl: "/certificates/technical/codechef-java-oop-df72490.pdf",
    previewUrl: "/certificates/previews/codechef-java-oop-df72490.webp",
    type: "Course Completion",
    featured: true,
  },
  {
    id: "codechef-practice-java",
    title: "Practice Java",
    issuer: "CodeChef",
    category: "Programming & Development",
    issueDate: "November 12, 2026",
    completionDate: "November 12, 2026",
    credentialId: "dd1a497",
    verificationUrl: "https://www.codechef.com/certificates/verify",
    description:
      "Completed comprehensive practice problem set solving computational exercises to strengthen Java language proficiency and coding efficiency.",
    skills: ["Java", "Algorithmic Practice", "Logic Building", "Debugging"],
    fileUrl: "/certificates/technical/codechef-practice-java-dd1a497.pdf",
    previewUrl: "/certificates/previews/codechef-practice-java-dd1a497.webp",
    type: "Practice Completion",
    featured: false,
  },
  {
    id: "aerophilia-prompt-battle",
    title: "Prompt Battle of Aerophilia",
    issuer: "Unstop & Aerophilia (SCEM)",
    category: "Hackathons & Competitions",
    issueDate: "May 2026",
    completionDate: null,
    credentialId: null,
    verificationUrl: null,
    description:
      "Participated as part of Team Ideators representing Sahyadri College of Engineering & Management in the Aerophilia Prompt Battle competition hosted on the Unstop platform.",
    skills: ["Prompt Engineering", "Applied AI", "Constrained Problem Solving", "Team Collaboration"],
    fileUrl: "/certificates/hackathons/aerophilia-prompt-battle-unstop.pdf",
    previewUrl: "/certificates/previews/aerophilia-prompt-battle-unstop.webp",
    type: "Competition Participation",
    featured: true,
  },
];
