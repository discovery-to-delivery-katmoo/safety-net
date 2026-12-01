// When Stripe says a payment succeeded: make the booking, then email a receipt
import Stripe from "npm:stripe";
import { createClient } from "npm:@supabase/supabase-js";
const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!);
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
Deno.serve(async (req) => {
  const event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature")!, Deno.env.get("STRIPE_WEBHOOK_SECRET")!);
  if (event.type === "checkout.session.completed") {
    const s = event.data.object as any;
    await db.rpc("book_class_for", { class_id: s.metadata.class_id, email: s.customer_details.email });
    await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "studio@example.com", to: s.customer_details.email, subject: "Your receipt", text: `Paid €${(s.amount_total / 100).toFixed(2)} for your class.` }) });
  }
  return new Response("ok");
});
