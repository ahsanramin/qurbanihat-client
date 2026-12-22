"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { toast } from "sonner";
import { signIn, signUp } from "@/lib/auth-client";
function Inner({ mode }: { mode: "login"|"register" }) {
  const router=useRouter(); const sp=useSearchParams(); const next=sp.get("next")||"/";
  const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setBusy(true);
    const f=new FormData(e.currentTarget);
    const email=String(f.get("email")), password=String(f.get("password"));
    const result = mode==="login"
      ? await signIn.email({ email, password })
      : await signUp.email({ name:String(f.get("name")), email, password, image:String(f.get("photo")||"") || undefined });
    setBusy(false);
    if (result.error) { toast.error(result.error.message || "Authentication failed"); return; }
    toast.success(mode==="login" ? "Welcome back!" : "Account created! Please login.");
    router.push(mode==="login" ? next : "/login"); router.refresh();
  }
  async function google(){
    // Absolute callback on the client origin so Google returns to the client
    // home page (via the /api/auth proxy), never to the server domain.
    const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";
    const result=await signIn.social({ provider:"google", callbackURL: `${window.location.origin}${safeNext}`, errorCallbackURL: `${window.location.origin}/login` });
    if (result?.error) toast.error(result.error.message || "Google login is not configured yet");
  }
  return <div className="mx-auto max-w-md px-4 py-16">
    <div className="glass animate__animated animate__fadeInUp rounded-[2rem] p-8">
      <h1 className="text-4xl font-black">{mode==="login"?"Login":"Register"}</h1>
      <p className="mt-2 text-white/65">{mode==="login"?"Welcome back to QurbaniHat.":"Create your QurbaniHat account."}</p>
      <form onSubmit={submit} className="mt-7 space-y-3">
        {mode==="register" && <><input required name="name" className="input" placeholder="Full name"/><input name="photo" className="input" placeholder="Photo URL (optional)"/></>}
        <input required type="email" name="email" className="input" placeholder="Email"/>
        <input required type="password" minLength={8} name="password" className="input" placeholder="Password"/>
        <button disabled={busy} className="btn w-full bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950 disabled:opacity-60">{busy?"Please wait…":mode==="login"?"Login":"Register"}</button>
      </form>
      <button onClick={google} className="btn mt-3 w-full bg-white text-black">Continue with Google</button>
      <p className="mt-5 text-center text-white/65">{mode==="login"?<>New here? <Link className="gold" href="/register">Register</Link></>:<>Already have an account? <Link className="gold" href="/login">Login</Link></>}</p>
    </div>
  </div>;
}
export function AuthForm({mode}:{mode:"login"|"register"}){return <Suspense><Inner mode={mode}/></Suspense>}
