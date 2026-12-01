import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
export default function Timetable() {
  const [classes, setClasses] = useState<any[]>([]);
  useEffect(() => { supabase.from("classes").select("id, name, starts_at, places_left").gte("starts_at", new Date().toISOString()).order("starts_at").then(({ data }) => setClasses(data ?? [])); }, []);
  return (<main><h1>This week</h1><ul>{classes.map((c) => (<li key={c.id}><Link to={`/class/${c.id}`}>{c.name}</Link> · {c.places_left} places left</li>))}</ul></main>);
}
