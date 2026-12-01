import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useWho } from "../lib/auth";
import { priceFor } from "../lib/price";
export default function ClassPage() {
  const { id } = useParams();
  const who = useWho();
  const [cls, setCls] = useState<any>(null);
  const [member, setMember] = useState<any>(null);
  useEffect(() => {
    supabase.from("classes").select("*").eq("id", id).single().then(({ data }) => setCls(data));
    if (who) supabase.from("members").select("monthly_plan").eq("id", who.id).single().then(({ data }) => setMember(data));
  }, [id, who]);
  async function book() {
    const cents = priceFor(!!member?.monthly_plan);
    if (cents === 0) {
      await supabase.rpc("book_class", { class_id: id });
      window.location.href = "/my-bookings";
    } else {
      // Drop-ins pay first; the booking is made by the Stripe webhook once payment succeeds
      const { data } = await supabase.functions.invoke("create-checkout", { body: { class_id: id, cents } });
      window.location.href = data.url;
    }
  }
  if (!cls) return <p>Loading…</p>;
  return (<main><h1>{cls.name}</h1><p>{cls.places_left} places left</p><button onClick={book}>Book</button></main>);
}
