import { useState } from "react";
import { matchJob } from "../services/api";

export default function JobMatcher() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyze() {
    if (!jobDescription.trim() || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      setResult(await matchJob(jobDescription));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="matcher-section" id="matcher">
      <div className="section-kicker">05 / ROLE ANALYSIS</div>
      <div className="matcher-heading">
        <div><p className="section-label">AI ENGINEERING JOB MATCH ANALYZER</p><h2>See how the profile aligns.</h2></div>
        <p>Paste an AI Engineering role description to compare it against Rushil's candidate profile.</p>
      </div>
      <div className="matcher-grid">
        <div className="jd-panel">
          <label htmlFor="job-description">Paste a job description</label>
          <textarea
            id="job-description"
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            placeholder="Paste the role requirements here..."
          />
          <button className="primary-button" onClick={analyze} disabled={loading || !jobDescription.trim()}>
            {loading ? "Analyzing..." : "Analyze role"}
          </button>
          {error && <div className="error-message" role="alert">{error}</div>}
        </div>
        <div className="result-panel">
          {!result && !loading && <div className="empty-state"><span>PX</span><p>Your evidence-based match analysis will appear here.</p><small>Analysis is based on the available profile, not a hiring probability.</small></div>}
          {loading && <div className="skeleton"><i></i><i></i><i></i></div>}
          {result && (
            <div className="match-result">
              <div className="score"><strong>{result.suitability_score}</strong><span>/100 evidence-based score</span></div>
              <p className="recommendation">Interview recommendation: <strong>{result.interview_recommendation.replaceAll("_", " ")}</strong></p>
              <ResultList title="Matching skills" items={result.matching_skills} />
              <ResultList title="Candidate strengths" items={result.candidate_strengths} />
              <ResultList title="Unverified requirements" items={result.unverified_requirements} />
              <ResultList title="Missing evidence" items={result.missing_evidence} />
              <ResultList title="Relevant projects" items={result.relevant_projects} />
              <p className="explanation">{result.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ResultList({ title, items }) {
  return (
    <div className="result-list">
      <h3>{title}</h3>
      <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
    </div>
  );
}
