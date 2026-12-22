"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowRight, BadgeCheck, CalendarCheck2, HeartHandshake, Loader2, Mail, PencilLine, ShieldCheck, Sparkles } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export default function Page() {
  const { data: session, isPending } = useSession(); const router = useRouter();
  useEffect(() => { if (!isPending && !session?.user) router.push("/login?next=/my-profile"); }, [isPending, session, router]);
  if (isPending || !session?.user) return (
    <div className="grid place-items-center px-4 py-32 text-center">
      <Loader2 size={40} className="animate-spin text-emerald-400" />
      <p className="mt-4 animate-pulse font-bold text-white/65">Loading your profile…</p>
    </div>
  );
  const u = session.user;
  return (
    <div className="qh-band relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-amber-500/20 blur-[110px]" />
      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <div className="animate__animated animate__fadeInUp mb-8 text-center">
          <span className="qh-eyebrow"><Sparkles size={14} /> My Profile</span>
          <h1 className="qh-title mt-4">Welcome, <span className="qh-grad">{u.name?.split(" ")[0]}</span></h1>
        </div>

        <section className="animate__animated animate__fadeInUp relative">
          <div aria-hidden className="absolute -inset-[1px] rounded-[2.55rem] bg-gradient-to-br from-emerald-400/60 via-transparent to-amber-400/60" />
          <div className="glass relative overflow-hidden rounded-[2.5rem] shadow-[0_40px_90px_rgba(0,0,0,.35)]">
            {/* Cover */}
            <div className="hero-dark relative h-44 overflow-hidden sm:h-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://i.ibb.co.com/TxfFh3Sh/cow2.jpg" alt="QurbaniHat cover" className="absolute inset-0 h-full min-h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04120b]/90 via-[#04120b]/25 to-transparent" />
              <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-emerald-950 shadow-lg">
                <BadgeCheck size={14} /> Verified Member
              </span>
            </div>
            {/* Identity */}
            <div className="relative px-6 pb-8 text-center sm:px-10">
              <div className="relative mx-auto -mt-16 w-fit sm:-mt-20">
                <div aria-hidden className="absolute -inset-2 rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 opacity-70 blur-lg" />
                {u.image
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={u.image} alt={u.name} className="relative h-32 w-32 rounded-full object-cover ring-4 ring-amber-300 sm:h-36 sm:w-36" />
                  : <div className="relative grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 text-6xl font-black text-emerald-950 ring-4 ring-amber-300 sm:h-36 sm:w-36">{u.name?.[0]}</div>}
              </div>
              <h2 className="mt-5 text-4xl font-black">{u.name}</h2>
              <p className="mt-2 flex items-center justify-center gap-2 font-semibold text-white/65">
                <Mail size={16} className="text-emerald-400" /> {u.email}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/my-profile/update" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 font-black text-emerald-950 shadow-xl">
                  <PencilLine size={17} /> Update Information
                </Link>
                <Link href="/animals" className="btn border border-white/15 bg-white/10">
                  Browse Animals <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Account cards */}
        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { icon: <ShieldCheck size={22} />, t: "Secure Account", d: "Protected by Better Auth email + Google sign-in." },
            { icon: <CalendarCheck2 size={22} />, t: "Booking Ready", d: "Open any animal and submit your booking in minutes." },
            { icon: <HeartHandshake size={22} />, t: "Seller Confirmation", d: "The seller confirms your booking directly after submit." },
          ].map((c) => (
            <div key={c.t} className="qh-card p-6">
              <span className="qh-icon !h-12 !w-12">{c.icon}</span>
              <h3 className="mt-4 font-black">{c.t}</h3>
              <p className="mt-1.5 text-sm leading-6 text-white/65">{c.d}</p>
            </div>
          ))}
        </section>

        <p className="mt-8 text-center text-sm text-white/55">
          Need help with a booking? <Link href="/contact" className="gold font-extrabold underline-offset-4 hover:underline">Contact the QurbaniHat team</Link>
        </p>
      </div>
    </div>
  );
}
