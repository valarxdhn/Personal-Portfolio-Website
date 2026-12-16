/**
 * @typedef {Object} SkillCategory
 * @property {string} name
 * @property {string} description
 * @property {string[]} projects
 * @property {{name: string, icon: string}[]} skills
 */

/** @type {SkillCategory[]} */
export const skillCategories = [
  {
    "name": "Implemented in projects",
    "projects": ["skillgraph", "ecogene-watch"],
    "description": "Next.js and React in SkillGraph, Supabase in EcoGene Watch, and Git for version control.",
    "skills": [
      {
        "name": "JavaScript",
        "icon": "Code2"
      },
      {
        "name": "Next.js",
        "icon": "Code2"
      },
      {
        "name": "React",
        "icon": "Code2"
      },
      {
        "name": "Supabase",
        "icon": "Code2"
      },
      {
        "name": "Git",
        "icon": "Code2"
      }
    ]
  },
  {
    "name": "Coursework and practice",
    "projects": [],
    "description": "Programming, data structures and algorithms through coursework and practice problems.",
    "skills": [
      {
        "name": "C",
        "icon": "Code2"
      },
      {
        "name": "C++",
        "icon": "Code2"
      },
      {
        "name": "Python",
        "icon": "Code2"
      },
      {
        "name": "Data Structures and Algorithms", "icon": "Code2"
      },
      {
        "name": "Java",
        "icon": "Code2"
      }
    ]
  },
  {
    "name": "Experiments",
    "projects": ["mithya-ai"],
    "description": "Routing requests in Mithya AI.",
    "skills": [
      {
        "name": "AI model routing",
        "icon": "Code2"
      },
      {
        "name": "Leaflet",
        "icon": "Code2"
      },
      {
        "name": "GPS simulation",
        "icon": "Code2"
      }
    ]
  }
];
