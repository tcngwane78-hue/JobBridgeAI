
import { matchJob } from "../../lib/matcher";

export default async function handler(req, res) {
  const { job, resumeText } = req.body;

  const result = await matchJob(job, resumeText);

  res.json(result);
}
