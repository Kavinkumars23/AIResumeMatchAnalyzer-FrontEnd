function ListSection({ title, items, className = '' }) {
  return (
    <div className="result-block">
      <h3>{title}</h3>
      {items && items.length > 0 ? (
        <ul className={`tag-list ${className}`}>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>No data available.</p>
      )}
    </div>
  )
}

function ResultCard({ result }) {
  const {
    matchScore,
    matchedSkills,
    missingSkills,
    strengths,
    improvements,
    finalVerdict,
  } = result

  return (
    <div className="card result-card">
      <h2>Analysis Result</h2>

      <div className="score-section">
        <div className="score-header">
          <span>Match Score</span>
          <strong>{matchScore}%</strong>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${matchScore}%` }}
          ></div>
        </div>
      </div>

      <ListSection title="Matched Skills" items={matchedSkills} className="matched" />
      <ListSection title="Missing Skills" items={missingSkills} className="missing" />
      <ListSection title="Strengths" items={strengths} />
      <ListSection title="Improvements" items={improvements} />

      <div className="result-block verdict">
        <h3>Final Verdict</h3>
        <p>{finalVerdict}</p>
      </div>
    </div>
  )
}

export default ResultCard