/**
 * @typedef {Object} Paper
 * @property {string} id
 * @property {string} title
 * @property {string} journal
 * @property {string} journalShort
 * @property {string} year
 * @property {string} volume
 * @property {string} pages
 * @property {string} paperId
 * @property {string} authorsCount
 * @property {string} publicationUrl
 * @property {string} summary
 */

/** @type {Paper} */
export const publishedPaper = {
  id: "ijirt-206803",
  title:
    "AI-Powered Rural Student Dropout Early Warning System with Explainable Predictions, SMS Alerts, and Government Scheme Recommendations",
  journal: "International Journal of Innovative Research in Technology (IJIRT)",
  journalShort: "IJIRT",
  year: "2026",
  volume: "13",
  pages: "509–513",
  paperId: "206803",
  authorsCount: "Seven authors",
  publicationUrl: "https://ijirt.org/article?manuscript=206803",
  summary: "The proposed system explains dropout risk estimates, sends SMS alerts and suggests government schemes for rural students.",
};

/**
 * @typedef {Object} ConferencePresentation
 * @property {string} id
 * @property {string} status
 * @property {string} type
 * @property {string} title
 * @property {string} conference
 * @property {string} institution
 * @property {string} dates
 * @property {string} certificateUrl
 */

/** @type {ConferencePresentation} */
export const conferencePresentation = {
  id: "intl-conference-presentation",
  status: "Presented",
  type: "International Academic Conference",
  title: "Academic Research Presentation (ICRICS 2026)",
  conference: "International Conference on Recent Innovation in Computer Science (ICRICS 2026)",
  institution: "Srinivas Institute of Technology, Mangaluru",
  dates: "May 11–12, 2026",
  certificateUrl: "/certificates/academic/icrics-2026-research-paper-presentation.pdf",
};
