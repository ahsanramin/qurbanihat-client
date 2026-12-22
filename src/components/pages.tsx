"use client";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, CalendarDays, ChevronDown,
  Clock3, Github, Globe, Mail, MapPin, MessageSquareText, Phone, Send,
  ShieldCheck, Sparkles, User,
} from "lucide-react";

export function PageShell({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="qh-band relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-amber-500/20 blur-[110px]" />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="animate__animated animate__fadeInUp mb-10 text-center sm:mb-12">
          <span className="qh-eyebrow"><Sparkles size={14} /> {eyebrow}</span>
          <h1 className="qh-title mx-auto mt-4 max-w-3xl">{title}</h1>
          {subtitle && <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/70">{subtitle}</p>}
          <div aria-hidden className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500" />
        </div>
        <div className="animate__animated animate__fadeInUp">{children}</div>
      </div>
    </div>
  );
}

const fieldCls = "input !rounded-2xl !py-3.5 !pl-11 font-medium shadow-inner transition focus:!border-amber-400 focus:ring-4 focus:ring-emerald-400/15";
function CField({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-bold tracking-wide">{label}</span>
      <span className="group relative block">
        <span className="pointer-events-none absolute left-4 top-4 text-emerald-500 transition group-focus-within:text-amber-500">{icon}</span>
        {children}
      </span>
    </label>
  );
}

export function ContactForm() {
  return (
    <form className="glass relative overflow-hidden rounded-[2rem] p-6 shadow-[0_30px_70px_rgba(0,0,0,.3)] sm:p-8"
      onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); toast.success("Message sent! We will reply soon."); }}>
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500" />
      <h2 className="flex items-center gap-2 text-2xl font-black"><MessageSquareText className="text-emerald-400" /> Send a message</h2>
      <p className="mt-1.5 text-sm text-white/65">Booking question, seller enquiry or feedback — we usually reply within a day.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <CField label="Your name" icon={<User size={18} />}><input required className={fieldCls} placeholder="Full name" autoComplete="name" /></CField>
        <CField label="Email address" icon={<Mail size={18} />}><input required type="email" className={fieldCls} placeholder="you@example.com" autoComplete="email" /></CField>
      </div>
      <div className="mt-4">
        <CField label="Subject" icon={<BookOpen size={18} />}><input className={fieldCls} placeholder="What is this about?" /></CField>
      </div>
      <div className="mt-4">
        <CField label="Message" icon={<MessageSquareText size={18} />}>
          <textarea required className={`${fieldCls} resize-y`} rows={5} placeholder="Write your message…" />
        </CField>
      </div>
      <button className="group mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-400 px-5 py-4 font-black text-emerald-950 shadow-[0_18px_40px_rgba(16,185,129,.35)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(245,158,11,.4)]">
        Send Message <Send size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-0.5" />
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-white/55">
        <ShieldCheck size={14} className="text-emerald-400" /> Your details stay private — no spam, ever.
      </p>
    </form>
  );
}

export const articles = [
  ["How to check a healthy cow", "Check bright eyes, clean teeth, strong legs, smooth skin and active movement. Avoid animals with visible defects, wounds or weakness."],
  ["Goat age guide for Qurbani", "A goat or sheep should be at least one year old. Black Bengal and Jamunapari are popular choices in Bangladesh."],
  ["Weight vs price: compare smartly", "Compare price per kg across breed and district, but remember health, age and meat quality matter more than weight alone."],
];

const articleMeta = [
  { img: "https://i.ibb.co.com/TxfFh3Sh/cow2.jpg", tag: "Health Guide", read: "4 min read", date: "Eid-ul-Adha 2027" },
  { img: "https://i.ibb.co.com/spzq6K1F/goat1.jpg", tag: "Age Rules", read: "3 min read", date: "Eid-ul-Adha 2027" },
  { img: "https://i.ibb.co.com/jkg0rgD0/sheep1.webp", tag: "Smart Buying", read: "5 min read", date: "Eid-ul-Adha 2027" },
];

export function BlogList() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {articles.map(([t, d], i) => (
        <article key={t} className="qh-card group flex flex-col">
          <div className="hero-dark relative h-52 overflow-hidden bg-gradient-to-br from-emerald-900 to-amber-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={articleMeta[i].img} alt={t} className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-emerald-950 shadow-lg">{articleMeta[i].tag}</span>
            <span className="absolute bottom-4 left-4 flex items-center gap-3 text-xs font-bold text-white/85">
              <span className="flex items-center gap-1"><CalendarDays size={13} /> {articleMeta[i].date}</span>
              <span className="flex items-center gap-1"><Clock3 size={13} /> {articleMeta[i].read}</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <span className="qh-num !text-4xl">0{i + 1}</span>
            <h2 className="mt-2 text-xl font-black leading-snug">{t}</h2>
            <p className="mt-3 flex-1 leading-7 text-white/70">{d}</p>
            <Link href="/animals" className="mt-5 inline-flex items-center gap-1.5 font-extrabold text-emerald-400 transition hover:gap-2.5 hover:text-amber-400">
              Browse animals <ArrowRight size={17} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <div className="space-y-4">
      {[
        ["How do I book an animal?", "Create an account, open an animal details page, fill the booking form and submit."],
        ["Is login required?", "Yes, booking and profile pages require login. Browsing is public."],
        ["How is price decided?", "Price depends on breed, weight, age and location, shown on every card."],
        ["Can I update my profile?", "Yes, from My Profile → Update Information you can change name and photo."],
      ].map(([q, a]) => (
        <details key={q} className="glass group overflow-hidden rounded-3xl transition hover:border-amber-400/40">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-extrabold [&::-webkit-details-marker]:hidden">
            {q}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 text-emerald-950 transition group-open:rotate-180">
              <ChevronDown size={18} />
            </span>
          </summary>
          <p className="px-6 pb-6 leading-7 text-white/70">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function AdminCard() {
  return (
    <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-emerald-300/20 bg-gradient-to-br from-emerald-500/15 via-transparent to-amber-500/15 shadow-[0_30px_70px_rgba(0,0,0,.3)]">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500" />
      <div className="glass flex flex-col items-center gap-7 p-8 text-center md:flex-row md:p-10 md:text-left">
        <div className="relative shrink-0">
          <div aria-hidden className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-emerald-400 to-amber-400 opacity-70 blur-lg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://ahsans-labib-ramin-portfolio.vercel.app/banner.webp?v=4" alt="Ahsan Labib Ramin"
            className="relative h-40 w-40 rounded-[1.75rem] bg-black/30 object-contain ring-2 ring-amber-300/70" />
          <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-emerald-950 shadow-lg">
            <BadgeCheck size={13} /> Verified Admin
          </span>
        </div>
        <div className="min-w-0">
          <span className="qh-eyebrow">Meet the Admin</span>
          <h2 className="mt-3 text-3xl font-black">Ahsan Labib <span className="qh-grad">Ramin</span></h2>
          <p className="gold mt-1 font-bold">Admin & Developer — QurbaniHat</p>
          <p className="mt-3 max-w-xl leading-7 text-white/70">
            Full-stack developer from Netrokona, Bangladesh. I built QurbaniHat so families can book healthy,
            fairly-priced Qurbani animals with complete transparency.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5 md:justify-start">
            {["Next.js", "NestJS", "TypeScript", "Tailwind CSS v4", "Better Auth"].map((t) => (
              <span key={t} className="qh-chip">{t}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link href="/contact" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 font-black text-emerald-950 shadow-lg">
              <Mail size={17} /> Contact Admin
            </Link>
            <a href="https://ahsans-labib-ramin-portfolio.vercel.app" target="_blank" rel="noreferrer" className="btn border border-white/15 bg-white/10">
              <Globe size={17} /> Portfolio <ArrowUpRight size={15} />
            </a>
            <a href="https://github.com/ahsanramin" target="_blank" rel="noreferrer" className="btn border border-white/15 bg-white/10">
              <Github size={17} /> GitHub <ArrowUpRight size={15} />
            </a>
          </div>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-white/60 md:justify-start">
            <span className="flex items-center gap-1.5"><MapPin size={15} className="text-emerald-400" /> Netrokona, Bangladesh</span>
            <span className="flex items-center gap-1.5"><Phone size={15} className="text-emerald-400" /> +880 1791-709212</span>
          </p>
        </div>
      </div>
    </div>
  );
}
