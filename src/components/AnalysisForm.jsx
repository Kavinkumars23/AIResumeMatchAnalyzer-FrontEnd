function AnalysisForm({
  resumeFile,
  setResumeFile,
  jobDescription,
  setJobDescription,
  handleAnalyze,
  loading,
}) {
  return (
    <form className="card form-card" onSubmit={handleAnalyze}>
      <div className="form-group">
        <label htmlFor="resume">Upload Resume</label>
        <input
          id="resume"
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          onChange={(e) => setResumeFile(e.target.files[0])}
        />
        {resumeFile && <small>Selected: {resumeFile.name}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="jobDescription">Job Description</label>
        <textarea
          id="jobDescription"
          rows="10"
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>

      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Analyzing...' : 'Analyze Resume'}
      </button>
    </form>
  )
}

export default AnalysisForm