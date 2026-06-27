
import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>🚀 JobBridgeAI</h1>
      <p>AI-powered job marketplace (Seeker + Employer + AI Matching)</p>

      <ul>
        <li><Link href="/jobs">Jobs</Link></li>
        <li><Link href="/dashboard/seeker">Seeker Dashboard</Link></li>
        <li><Link href="/dashboard/employer">Employer Dashboard</Link></li>
        <li><Link href="/post-job">Post Job</Link></li>
      </ul>
    </div>
  );
}
