import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useWho } from "../lib/auth";
export default function OwnerClasses() {
  const who = useWho();
  const [name, setName] = useState(""); const [startsAt, setStartsAt] = useState(""); const [places, setPlaces] = useState(12);
  if (!who?.isOwner) return <p>Only the studio owner can add classes.</p>;
  async function add() { await supabase.from("classes").insert({ name, starts_at: startsAt, places_left: places }); }
  return (<main><h1>Add a class</h1><input value={name} onChange={(e) => setName(e.target.value)} /><input type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} /><input type="number" value={places} onChange={(e) => setPlaces(Number(e.target.value))} /><button onClick={add}>Add class</button></main>);
}
