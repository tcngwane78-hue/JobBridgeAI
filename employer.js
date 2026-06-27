
import { useState } from "react";

export default function Employer() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const postJob = async () => {
    await fetch("/api/jobs", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ title, description, company: "MyCompany" })
    });

    alert("Job posted");
  };

  return (
    <div style={{padding:40}}>
      <h1>Employer Dashboard</h1>

      <input placeholder="title" onChange={e=>setTitle(e.target.value)} />
      <br />
      <textarea placeholder="description" onChange={e=>setDescription(e.target.value)} />
      <br />
      <button onClick={postJob}>Post Job</button>
    </div>
  );
}
