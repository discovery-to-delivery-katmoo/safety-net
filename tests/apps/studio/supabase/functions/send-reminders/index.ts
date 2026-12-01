// Runs every evening at 18:00: emails everyone booked for tomorrow
import { createClient } from "npm:@supabase/supabase-js";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
Deno.serve(async () => {
  const { data } = await db.from("tomorrows_bookings").select("email, class_name, starts_at");
  for (const b of data ?? []) {
    await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "studio@example.com", to: b.email, subject: "See you tomorrow", text: `${b.class_name} at ${b.starts_at}` }) });
  }
  return new Response("sent");
});
