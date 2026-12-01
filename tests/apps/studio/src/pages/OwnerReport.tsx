import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useWho } from "../lib/auth";
// Attendance per class for last month (counts bookings, not money)
export default function OwnerReport() {
  const who = useWho();
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { supabase.from("monthly_attendance").select("*").then(({ data }) => setRows(data ?? [])); }, []);
  if (!who?.isOwner) return <p>Only the studio owner can see the report.</p>;
  return (<main><h1>Last month</h1><ul>{rows.map((r) => (<li key={r.class_name}>{r.class_name}: {r.bookings} bookings</li>))}</ul></main>);
}
