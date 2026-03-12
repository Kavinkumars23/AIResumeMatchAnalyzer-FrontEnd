function ListSection({ title, items, variant = "default" }) {
  const getItemClasses = () => {
    switch (variant) {
      case "matched":
        return "bg-emerald-100 text-emerald-700 border border-emerald-200"
      case "missing":
        return "bg-rose-100 text-rose-700 border border-rose-200"
      case "strength":
        return "bg-sky-100 text-sky-700 border border-sky-200"
      case "improvement":
        return "bg-amber-100 text-amber-700 border border-amber-200"
      default:
        return "bg-slate-100 text-slate-700 border border-slate-200"
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-slate-800">{title}</h3>

      {items && items.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {items.map((item, index) => (
            <span
              key={index}
              className={`rounded-full px-4 py-2 text-sm font-medium ${getItemClasses()}`}
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No data available.</p>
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

  const safeScore = Math.max(0, Math.min(matchScore || 0, 100))

  const getScoreColor = () => {
    if (safeScore >= 75) return "text-emerald-600"
    if (safeScore >= 50) return "text-amber-500"
    return "text-rose-500"
  }

  const getProgressColor = () => {
    if (safeScore >= 75) return "from-emerald-500 to-green-400"
    if (safeScore >= 50) return "from-amber-500 to-yellow-400"
    return "from-rose-500 to-red-400"
  }

  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Analysis Complete
          </p>
          <h2 className="text-3xl font-bold text-slate-900">Resume Match Result</h2>
          <p className="mt-2 text-sm text-slate-500">
            Here is the AI-powered comparison between the resume and job description.
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div
            className="relative flex h-28 w-28 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(${
                safeScore >= 75
                  ? "#10b981"
                  : safeScore >= 50
                  ? "#f59e0b"
                  : "#f43f5e"
              } ${safeScore * 3.6}deg, #e2e8f0 0deg)`,
            }}
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-inner">
              <span className={`text-2xl font-bold ${getScoreColor()}`}>
                {safeScore}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8 rounded-2xl bg-slate-50 p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-base font-semibold text-slate-700">Match Score</span>
          <span className={`text-lg font-bold ${getScoreColor()}`}>{safeScore}%</span>
        </div>

        <div className="h-4 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${getProgressColor()} transition-all duration-700`}
            style={{ width: `${safeScore}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ListSection
          title="Matched Skills"
          items={matchedSkills}
          variant="matched"
        />
        <ListSection
          title="Missing Skills"
          items={missingSkills}
          variant="missing"
        />
        <ListSection
          title="Strengths"
          items={strengths}
          variant="strength"
        />
        <ListSection
          title="Improvements"
          items={improvements}
          variant="improvement"
        />
      </div>

      <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">Final Verdict</h3>
        <p className="leading-7 text-slate-700">{finalVerdict}</p>
      </div>
    </section>
  )
}

export default ResultCard