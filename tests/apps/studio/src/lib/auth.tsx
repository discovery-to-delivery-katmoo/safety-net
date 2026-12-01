// Used by every page: who is signed in, and whether they are the owner.
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "./supabase";
type Who = { id: string; email: string; isOwner: boolean } | null;
const AuthContext = createContext<Who>(null);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [who, setWho] = useState<Who>(null);
  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return setWho(null);
      const { data: profile } = await supabase.from("profiles").select("is_owner").eq("id", data.user.id).single();
      setWho({ id: data.user.id, email: data.user.email ?? "", isOwner: !!profile?.is_owner });
    });
  }, []);
  return <AuthContext.Provider value={who}>{children}</AuthContext.Provider>;
}
export const useWho = () => useContext(AuthContext);
