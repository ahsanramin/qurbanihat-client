"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight, BadgeCheck, Eye, EyeOff, HeartHandshake, Image as ImageIcon,
  Loader2, Lock, Mail, MapPin, ShieldCheck, Sparkles, Star, Truck, User,
} from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";

const SHOWCASE = [
  "https://i.ibb.co.com/TxfFh3Sh/cow2.jpg",
  "https://i.ibb.co.com/spzq6K1F/goat1.jpg",
  "https://i.ibb.co.com/jkg0rgD0/sheep1.webp",
  "https://i.ibb.co.com/Jjpbf4NY/b.jpg",
];

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/>
    </svg>
  );
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-bold tracking-wide">{label}</span>
      <span className="group relative block">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500 transition group-focus-within:text-amber-500">{icon}</span>
        {children}
      </span>
    </label>
  );
}

const inputCls = "input !rounded-2xl !py-3.5 !pl-11 pr-11 font-medium shadow-inner transition focus:!border-amber-400 focus:ring-4 focus:ring-emerald-400/15";

function Inner({ mode }: { mode: "login" | "register" }) {
  const router = useRouter(); const sp = useSearchParams(); const next = sp.get("next") || "/";
  const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [pw, setPw] = useState("");
  const strength = useMemo(() => {
    let s = 0;
    if (pw.length >= 8) s++;
    if (pw.length >= 12) s++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
    if (/\d/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  }, [pw]);
  const strengthLabel = ["Too weak", "Weak", "Fair", "Good", "Strong", "Excellent"][strength];
  const strengthColor = ["#f87171", "#fb923c", "#facc15", "#a3e635", "#34d399", "#10b981"][strength];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")), password = String(f.get("password"));
    const result = mode === "login"
      ? await signIn.email({ email, password })
      : await signUp.email({ name: String(f.get("name")), email, password, image: String(f.get("photo") || "") || undefined });
    setBusy(false);
    if (result.error) { toast.error(result.error.message || "Authentication failed"); return; }
    toast.success(mode === "login" ? "Welcome back!" : "Account created! Please login.");
    router.push(mode === "login" ? next : "/login"); router.refresh();
  }
  async function google() {
    // Absolute callback on the client origin so Google returns to the client
    // home page (via the /api/auth proxy), never to the server domain.
    const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";
    const result = await signIn.social({ provider: "google", callbackURL: `${window.location.origin}${safeNext}`, errorCallbackURL: `${window.location.origin}/login` });
    if (result?.error) toast.error(result.error.message || "Google login is not configured yet");
  }

  const isLogin = mode === "login";

  return (
    <div className="qh-band relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-amber-500/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:py-16">

        {/* ===== Showcase panel ===== */}
        <section className="hero-dark animate__animated animate__fadeInLeft relative hidden overflow-hidden rounded-[2.5rem] border border-emerald-300/20 shadow-[0_40px_90px_rgba(0,0,0,.45)] lg:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SHOWCASE[0]} alt="Premium Qurbani cow" className="absolute inset-0 h-full min-h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04120b] via-[#04120b]/55 to-[#04120b]/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/60 to-transparent" />
          <div className="relative flex h-full flex-col justify-between p-9 text-white">
            <div>
              <span className="qh-eyebrow"><Sparkles size={14} /> QurbaniHat Premium</span>
              <h2 className="mt-5 max-w-md text-4xl font-black leading-[1.05] xl:text-5xl">
                Your Qurbani, <span className="qh-grad">booked like a premium product</span>
              </h2>
              <p className="mt-4 max-w-md text-white/75">
                Health-checked animals, transparent prices and seller confirmation — from trusted farms across Bangladesh.
              </p>
            </div>
            <div>
              <div className="flex gap-3">
                {SHOWCASE.slice(1).map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="Qurbani animal" className="h-20 w-24 rounded-2xl border border-white/25 object-cover shadow-xl transition hover:-translate-y-1" />
                ))}
                <div className="glass grid h-20 w-24 place-items-center rounded-2xl text-center">
                  <div><p className="text-xl font-black text-amber-300">15+</p><p className="text-[11px] font-bold uppercase tracking-wider text-white/70">Animals</p></div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { icon: <ShieldCheck size={18} />, t: "Health Checked", s: "Every animal verified" },
                  { icon: <MapPin size={18} />, t: "11 Districts", s: "Trusted local farms" },
                  { icon: <Truck size={18} />, t: "Delivery Support", s: "Eid-ul-Adha 2027" },
                ].map((f) => (
                  <div key={f.t} className="glass rounded-2xl p-3.5">
                    <span className="text-amber-300">{f.icon}</span>
                    <p className="mt-1.5 text-sm font-extrabold">{f.t}</p>
                    <p className="text-xs text-white/65">{f.s}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 text-sm">
                <span className="flex text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</span>
                <span className="font-bold">Loved by Qurbani families</span>
                <span className="text-white/60">· 100% price transparency</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Form panel ===== */}
        <section className="animate__animated animate__fadeInUp relative">
          <div className="absolute -inset-[1px] rounded-[2.55rem] bg-gradient-to-br from-emerald-400/60 via-transparent to-amber-400/60" aria-hidden />
          <div className="glass relative rounded-[2.5rem] p-6 shadow-[0_40px_90px_rgba(0,0,0,.35)] sm:p-9">
            {/* Mobile banner */}
            <div className="hero-dark relative mb-6 overflow-hidden rounded-3xl lg:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SHOWCASE[0]} alt="Premium Qurbani cow" className="h-36 w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04120b]/90 to-transparent" />
              <p className="absolute bottom-3 left-4 right-4 text-lg font-black text-white">Your Qurbani, <span className="qh-grad">booked premium</span></p>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="qh-eyebrow">{isLogin ? <Lock size={13} /> : <Sparkles size={13} />} {isLogin ? "Welcome back" : "Join QurbaniHat"}</span>
                <h1 className="mt-3 text-4xl font-black leading-none sm:text-[2.6rem]">
                  {isLogin ? <>Login to <span className="qh-grad">QurbaniHat</span></> : <>Create your <span className="qh-grad">account</span></>}
                </h1>
                <p className="mt-2.5 text-white/65">
                  {isLogin ? "Book your Eid-ul-Adha animal in minutes." : "One account for booking, profile and seller confirmation."}
                </p>
              </div>
              <span className="qh-icon hidden shrink-0 sm:grid"><HeartHandshake size={26} /></span>
            </div>

            {/* Mode switch */}
            <div className="mt-7 grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-white/5 p-1" role="tablist" aria-label="Authentication mode">
              <Link href="/login" role="tab" aria-selected={isLogin}
                className={`rounded-full py-2.5 text-center text-sm font-extrabold transition ${isLogin ? "bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950 shadow-lg" : "text-white/65 hover:text-amber-300"}`}>
                Login
              </Link>
              <Link href="/register" role="tab" aria-selected={!isLogin}
                className={`rounded-full py-2.5 text-center text-sm font-extrabold transition ${!isLogin ? "bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950 shadow-lg" : "text-white/65 hover:text-amber-300"}`}>
                Register
              </Link>
            </div>

            <button onClick={google} type="button"
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-5 py-3.5 font-extrabold text-neutral-800 shadow-[0_14px_35px_rgba(0,0,0,.25)] ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(0,0,0,.3)] active:translate-y-0">
              <GoogleIcon /> Continue with Google
            </button>

            <div className="my-6 flex items-center gap-4" aria-hidden>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-400/50 to-amber-400/50" />
              <span className="text-xs font-extrabold uppercase tracking-[.2em] text-white/50">or with email</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-emerald-400/50 to-amber-400/50" />
            </div>

            <form onSubmit={submit} className="space-y-4">
              {!isLogin && (
                <>
                  <Field label="Full name" icon={<User size={18} />}>
                    <input required name="name" autoComplete="name" className={inputCls} placeholder="Your full name" />
                  </Field>
                  <Field label="Photo URL (optional)" icon={<ImageIcon size={18} />}>
                    <input name="photo" type="url" autoComplete="photo" className={inputCls} placeholder="https://example.com/photo.jpg" />
                  </Field>
                </>
              )}
              <Field label="Email address" icon={<Mail size={18} />}>
                <input required type="email" name="email" autoComplete="email" className={inputCls} placeholder="you@example.com" />
              </Field>
              <div>
                <Field label="Password" icon={<Lock size={18} />}>
                  <input required type={showPw ? "text" : "password"} name="password" minLength={8}
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    value={pw} onChange={(e) => setPw(e.target.value)}
                    className={inputCls} placeholder={isLogin ? "Your password" : "Minimum 8 characters"} />
                  <button type="button" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/55 transition hover:text-amber-400">
                    {showPw ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </Field>
                {!isLogin && pw.length > 0 && (
                  <div className="mt-2.5" aria-live="polite">
                    <div className="flex gap-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="h-1.5 flex-1 rounded-full transition-all duration-300"
                          style={{ background: i < strength ? strengthColor : "rgba(128,128,128,.25)" }} />
                      ))}
                    </div>
                    <p className="mt-1.5 text-xs font-bold" style={{ color: strengthColor }}>
                      Password strength: {strengthLabel}
                      <span className="font-medium text-white/50"> · mix letters, numbers & symbols</span>
                    </p>
                  </div>
                )}
              </div>

              <button disabled={busy} type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-400 px-5 py-4 text-base font-black text-emerald-950 shadow-[0_18px_40px_rgba(16,185,129,.35)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(245,158,11,.4)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60">
                {busy ? <><Loader2 size={20} className="animate-spin" /> Please wait…</>
                  : <>{isLogin ? "Login & Continue" : "Create My Account"} <ArrowRight size={20} className="transition group-hover:translate-x-1" /></>}
              </button>
            </form>

            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              {[
                { icon: <ShieldCheck size={16} />, t: "Secure auth" },
                { icon: <BadgeCheck size={16} />, t: "Verified sellers" },
                { icon: <HeartHandshake size={16} />, t: "No hidden fees" },
              ].map((b) => (
                <div key={b.t} className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3">
                  <span className="mx-auto grid w-fit text-emerald-400">{b.icon}</span>
                  <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wide text-white/65">{b.t}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-white/65">
              {isLogin
                ? <>New here? <Link className="gold font-extrabold underline-offset-4 hover:underline" href="/register">Create an account</Link></>
                : <>Already have an account? <Link className="gold font-extrabold underline-offset-4 hover:underline" href="/login">Login</Link></>}
            </p>
            <p className="mt-3 text-center text-xs leading-relaxed text-white/50">
              By continuing you agree to our{" "}
              <Link href="/terms" className="font-bold underline-offset-2 hover:underline">Terms</Link> and{" "}
              <Link href="/privacy" className="font-bold underline-offset-2 hover:underline">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
export function AuthForm({ mode }: { mode: "login" | "register" }) { return <Suspense><Inner mode={mode} /></Suspense>; }
