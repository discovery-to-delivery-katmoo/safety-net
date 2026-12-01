// Creates a Stripe Checkout session for a drop-in booking
import Stripe from "npm:stripe";
const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!);
Deno.serve(async (req) => {
  const { class_id, cents } = await req.json();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price_data: { currency: "eur", unit_amount: cents, product_data: { name: "Drop-in class" } }, quantity: 1 }],
    metadata: { class_id },
    success_url: `${Deno.env.get("SITE_URL")}/my-bookings`,
    cancel_url: `${Deno.env.get("SITE_URL")}/class/${class_id}`,
  });
  return Response.json({ url: session.url });
});
