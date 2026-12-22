import Link from "next/link";
import { ArrowRight, BadgeCheck, HeartHandshake, MapPin, ShieldCheck, Sparkles, Target, Truck } from "lucide-react";
import { AdminCard, PageShell } from "@/components/pages";

const values = [
  { icon: <Target size={24} />, t: "Our Mission", d: "Make Qurbani animal booking honest and easy for every family in Bangladesh." },
  { icon: <BadgeCheck size={24} />, t: "Our Promise", d: "Verified listings with clear breed, weight, age, location and price — no surprises." },
  { icon: <MapPin size={24} />, t: "Our Coverage", d: "Animals from 11 districts across Bangladesh, from trusted local farms." },
];
const stats = [["15+", "Animals listed"], ["11", "Districts covered"], ["4", "Animal types"], ["100%", "Price transparency"]];

export default function Page() {
  return (
    <PageShell eyebrow="About Us" title="About QurbaniHat"
      subtitle="A premium livestock booking platform for Bangladesh — explore healthy cows, goats, sheep and buffalo, then book online after login.">
      <section className="hero-dark relative overflow-hidden rounded-[2.5rem] border border-emerald-300/20 shadow-[0_40px_90px_rgba(0,0,0,.45)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://i.ibb.co.com/TxfFh3Sh/cow2.jpg" alt="Healthy Qurbani cow" className="absolute inset-0 h-full min-h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04120b] via-[#04120b]/45 to-transparent" />
        <div className="relative flex min-h-[26rem] flex-col justify-end p-7 text-white sm:p-10">
          <span className="qh-eyebrow w-fit"><Sparkles size={14} /> Eid-ul-Adha 2027 booking open</span>
          <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight sm:text-5xl">Your Qurbani, <span className="qh-grad">booked like a premium product</span></h2>
          <p className="mt-3 max-w-2xl leading-7 text-white/80">We help families explore healthy animals with transparent details and book with confidence — seller confirmation, fair pricing and delivery support included.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/animals" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 font-black text-emerald-950 shadow-xl">Browse Animals <ArrowRight size={18} /></Link>
            <Link href="/contact" className="btn border border-white/30 bg-white/10 text-white backdrop-blur">Talk to Us</Link>
          </div>
        </div>
      </section>
      <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([n, l]) => (
          <div key={l} className="qh-card p-6 text-center">
            <p className="qh-grad text-4xl font-black">{n}</p>
            <p className="mt-1.5 text-xs font-extrabold uppercase tracking-[.14em] text-white/60">{l}</p>
          </div>
        ))}
      </section>
      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {values.map((v, i) => (
          <div key={v.t} className="qh-card p-7">
            <div className="flex items-start justify-between"><span className="qh-icon">{v.icon}</span><span className="qh-num !text-4xl">0{i + 1}</span></div>
            <h2 className="mt-5 text-2xl font-black">{v.t}</h2>
            <p className="mt-2.5 leading-7 text-white/70">{v.d}</p>
          </div>
        ))}
      </section>
      <section className="glass mt-8 grid gap-5 rounded-[2rem] p-7 sm:grid-cols-3 sm:p-8">
        {[
          { icon: <ShieldCheck size={22} />, t: "Health Checked", d: "Every listed animal is checked for health, age and visible defects." },
          { icon: <HeartHandshake size={22} />, t: "Seller Confirmation", d: "Your booking is confirmed directly by the seller — no middleman games." },
          { icon: <Truck size={22} />, t: "Delivery Support", d: "Guidance for safe transport before Eid-ul-Adha, wherever you are." },
        ].map((f) => (
          <div key={f.t} className="flex gap-4">
            <span className="qh-icon !h-12 !w-12 shrink-0">{f.icon}</span>
            <div><h3 className="font-black">{f.t}</h3><p className="mt-1 text-sm leading-6 text-white/65">{f.d}</p></div>
          </div>
        ))}
      </section>
      <AdminCard />
    </PageShell>
  );
}
