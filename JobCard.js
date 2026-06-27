
import { useState } from "react";

export default function JobCard({ job }) {
  const [result, setResult] = useState(null);

  const runAI = async () => {
    const resumeText = localStorage.getItem("resume") || "";

    const res = await fetch("/api/ai-match", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ job, resumeText })
    });

    setResult(await res.json());
  };

  return (
    <div style={{ border: "1px solid #ddd", margin: 10, padding: 10 }}>
      <h3>{job.title}</h3>
      <p>{job.company}</p>

      <button onClick={runAI}>AI Match</button>

      {result && (
        <div>
          <p>Score: {result.score}</p>
          <p>{result.reason}</p>
        </div>
      )}
    </div>
  );
}
