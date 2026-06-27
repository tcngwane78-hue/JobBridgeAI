
let jobs = [
  { id: "1", title: "Frontend Dev", description: "React dev", company: "TechCorp" }
];

export default function handler(req, res) {
  if (req.method === "GET") return res.json(jobs);

  if (req.method === "POST") {
    const job = { id: Date.now().toString(), ...req.body };
    jobs.push(job);
    return res.json(job);
  }
}
