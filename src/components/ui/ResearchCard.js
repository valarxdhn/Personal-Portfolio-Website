/** @param {{ paper: import("@/data/research").Paper, conference: import("@/data/research").ConferencePresentation }} props */
export default function ResearchCard({ paper, conference }) {
  return (
    <article className="paper">
      <h3>{paper.title}</h3>
      <p>{paper.summary}</p>
      <p>{paper.journal} · {paper.year} · Vol. {paper.volume}, pp. {paper.pages} · {paper.authorsCount}</p>
      <div className="record-links">
        <a href={paper.publicationUrl}>Read IJIRT paper {paper.paperId}</a>
      </div>
      <h4>Presented at ICRICS 2026</h4>
      <p>{conference.conference}<br />{conference.institution} · {conference.dates}</p>
      <a href={conference.certificateUrl}>Presentation certificate (PDF)</a>
    </article>
  );
}
