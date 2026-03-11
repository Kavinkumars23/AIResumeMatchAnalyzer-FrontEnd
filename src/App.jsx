import { useState } from 'react'
import axios from 'axios'
import AnalysisForm from './components/AnalysisForm'
import ResultCard from './components/ResultCard'

function App() {

  const [resumeFile, setResumeFile] = useState(null)
  const [jobDescription, setJobDescription] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

const handleAnalyze = async (e) => {
  e.preventDefault()

  try {
    const formData = new FormData()
    formData.append("ResumeFile", resumeFile)
    formData.append("JobDescription", jobDescription)

    console.log("Resume File:", resumeFile)
    console.log("Job Description:", jobDescription)

    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1])
    }

    const response = await axios.post(
      "https://localhost:7179/api/ResumeAnalysis/analyze",
      formData
    )

    setResult(response.data)
  } catch (error) {
    console.error("Full error:", error)
    console.error("Response data:", error.response?.data)
    console.error("Status:", error.response?.status)
  }
}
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

    </div>
  )
}

export default App