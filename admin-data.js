
import { supabase } from "../../lib/supabase";

export default async function handler(req,res){
  const users = await supabase.from("users").select("*");
  const jobs = await supabase.from("jobs").select("*");

  res.json({users:users.data, jobs:jobs.data});
}
