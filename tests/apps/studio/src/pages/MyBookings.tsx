import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
export default function MyBookings() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { supabase.from("bookings").select("id, classes(name, starts_at)").then(({ data }) => setRows(data ?? [])); }, []);
  async function cancel(id: string) {
    // The database refuses cancellations less than 12 hours before the class
    const { error } = await supabase.rpc("cancel_booking", { booking_id: id });
    if (!error) setRows(rows.filter((r) => r.id !== id));
  }
  return (<main><h1>My bookings</h1><ul>{rows.map((r) => (<li key={r.id}>{r.classes.name} <button onClick={() => cancel(r.id)}>Cancel</button></li>))}</ul></main>);
}
