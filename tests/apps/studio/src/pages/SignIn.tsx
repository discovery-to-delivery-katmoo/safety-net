import { useState } from "react";
import { supabase } from "../lib/supabase";
export default function SignIn() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  async function send() {
    await supabase.auth.signInWithOtp({ email });
    setSent(true);
  }
  if (sent) return <p>Check your email for a sign-in link.</p>;
  return (<main><h1>Sign in</h1><label>Email <input value={email} onChange={(e) => setEmail(e.target.value)} /></label><button onClick={send}>Send me a link</button></main>);
}
