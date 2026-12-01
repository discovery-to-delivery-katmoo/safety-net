// Runs on the 1st of each month: emails the owner last month's attendance
import { createClient } from "npm:@supabase/supabase-js";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
Deno.serve(async () => {
  const { data } = await db.from("monthly_attendance").select("*");
  const text = (data ?? []).map((r: any) => `${r.class_name}: ${r.bookings}`).join("\n");
  await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "studio@example.com", to: Deno.env.get("OWNER_EMAIL"), subject: "Last month", text }) });
  return new Response("sent");
});
