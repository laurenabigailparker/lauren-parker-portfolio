import { cases, caseDetails } from "../lib/project-cases";

export default function ProjectCaseStudy({ project }: { project: string }) {
  const study = cases[project];
  const evidence = caseDetails[project];

  return (
    <details className="case-study" id={`case-${project}`} name="project-case-study">
      <summary className="case">
        <span className="case-label">Read case study</span>
        <span className="case-chevron" aria-hidden="true" />
      </summary>
      <div className="case-content">
        <p className="case-intro">{study.summary}</p>
        <h4>The challenge</h4>
        <p>{study.problem}</p>
        <h4>My approach</h4>
        <ul>{study.approach.map((step) => <li key={step}>{step}</li>)}</ul>
        <h4>Technology</h4>
        <p>{study.stack}</p>
        <h4>Result</h4>
        <p>{study.outcome}</p>
        {evidence && (
          <div className="detail-evidence">
            <h4>Engineering decision</h4>
            <p>{evidence.decision}</p>
            <h4>Verification considerations</h4>
            <p>{evidence.verification}</p>
            <h4>Project evidence</h4>
            <p>{evidence.evidence}</p>
          </div>
        )}
        {(study.url || study.github) && (
          <div className="case-links">
            {study.url && <a className="primary" href={study.url} target="_blank" rel="noopener noreferrer">Visit live project</a>}
            {study.github && <a className="secondary" href={study.github} target="_blank" rel="noopener noreferrer">View source code</a>}
          </div>
        )}
      </div>
    </details>
  );
}
