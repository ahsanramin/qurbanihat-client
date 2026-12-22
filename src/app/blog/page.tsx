import Link from "next/link";
import { ArrowRight, BookOpenCheck, Sparkles } from "lucide-react";
import { BlogList, PageShell } from "@/components/pages";

export default function Page() {
  return (
    <PageShell eyebrow="Blog" title="Tips & Articles"
      subtitle="Practical Qurbani knowledge — health checks, age rules and smart buying — so your family chooses with confidence.">
      <BlogList />
      <section className="hero-dark relative mt-10 overflow-hidden rounded-[2.5rem] border border-emerald-300/20 shadow-[0_40px_90px_rgba(0,0,0,.45)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://i.ibb.co.com/TxfFh3Sh/cow2.jpg" alt="Healthy Qurbani cow" className="absolute inset-0 h-full min-h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04120b]/95 via-[#04120b]/70 to-transparent" />
        <div className="relative max-w-2xl p-7 text-white sm:p-10">
          <span className="qh-eyebrow"><BookOpenCheck size={14} /> Ready when you are</span>
          <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Put the tips to work — <span className="qh-grad">meet your animal</span></h2>
          <p className="mt-3 leading-7 text-white/80">Every QurbaniHat listing shows breed, weight, age, location and price up front, so the checks you just read take seconds, not hours.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/animals" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 font-black text-emerald-950 shadow-xl">Browse Animals <ArrowRight size={18} /></Link>
            <Link href="/help" className="btn border border-white/30 bg-white/10 text-white backdrop-blur"><Sparkles size={16} /> Help & FAQ</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
