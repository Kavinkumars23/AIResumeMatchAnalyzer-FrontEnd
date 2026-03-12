import { useState } from 'react'
import axios from 'axios'
import AnalysisForm from './components/AnalysisForm'
import ResultCard from './components/ResultCard'

function App() {

  const [resumeFile, setResumeFile] = useState(null)
  const [jobDescription, setJobDescription] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

const [error, setError] = useState("");

const handleAnalyze = async (e) => {
  e.preventDefault();

  if (!resumeFile) {
    setError("Please upload a resume.");
    return;
  }

  if (!jobDescription || jobDescription.trim().length === 0) {
    setError("Please enter a job description.");
    return;
  }

  setError("");

  try {
    const formData = new FormData();
    formData.append("ResumeFile", resumeFile);
    formData.append("JobDescription", jobDescription);
    setLoading(true);
    const response = await axios.post(
      "https://localhost:7179/api/ResumeAnalysis/analyze",
      formData
    );

    setResult(response.data);
    setLoading(false);
  } catch (error) {
    console.error(error);
  }
};
  return (
    <div>

      <h1>AI Resume Match Analyzer</h1>

      <AnalysisForm
        setResumeFile={setResumeFile}
        setJobDescription={setJobDescription}
        handleAnalyze={handleAnalyze}
        loading={loading}
      />

      {result && <ResultCard result={result} />}
      {error && (
  <div className="error-box">
    {error}
  </div>
)}

    </div>
  )
}

export default App