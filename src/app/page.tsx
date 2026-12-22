"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck, HeartPulse, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { AnimalCard, LoadingGrid } from "@/components/ui";
import { fetchAnimals, type Animal } from "@/lib/animals";
import { ExtraSections } from "@/components/extra";
export default function Home(){
  const [animals,setAnimals]=useState<Animal[]|null>(null);
  useEffect(()=>{fetchAnimals().then(setAnimals)},[]);
  return <>
  <section className="hero-dark relative overflow-hidden">
    <img src="https://i.ibb.co.com/7dXhMVFm/cow1.webp" alt="Qurbani cow" className="absolute inset-0 h-full w-full object-cover opacity-35"/>
    <div className="absolute inset-0 bg-gradient-to-r from-[#07130d] via-[#07130d]/80 to-transparent"/>
    <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-36">
      <p className="animate__animated animate__fadeInDown inline-flex items-center gap-2 rounded-full border border-amber-300/40 px-4 py-1 text-sm text-amber-200"><Sparkles size={16}/> Eid-ul-Adha 2027 Booking Open</p>
      <h1 className="animate__animated animate__fadeInUp mt-5 max-w-3xl text-5xl font-black leading-tight md:text-7xl">Find Your Perfect <span className="gold">Qurbani Animal</span></h1>
      <p className="mt-5 max-w-2xl text-lg text-white/75">Healthy cows, goats, sheep and buffalo from trusted farms across Bangladesh — transparent price, weight and location on every listing.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/animals" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950">Browse Animals <ArrowRight size={18}/></Link><Link href="/register" className="btn glass">Create Account</Link></div>
      <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 text-center">
        {[["15+","Animals"],["11","Districts"],["4","Types"]].map(([n,l])=><div key={l} className="glass rounded-2xl p-4"><p className="text-3xl font-black gold">{n}</p><p className="text-sm text-white/65">{l}</p></div>)}
      </div>
    </div>
  </section>
  <section className="mx-auto max-w-7xl px-4 py-16">
    <div className="mb-8 flex items-end justify-between"><div><p className="gold font-semibold">Handpicked</p><h2 className="text-4xl font-black">Featured Animals</h2></div><Link href="/animals" className="hidden items-center gap-1 text-amber-300 md:flex">View all <ArrowRight size={16}/></Link></div>
    {animals ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{animals.slice(0,4).map(a=><AnimalCard key={a.id} animal={a}/>)}</div> : <LoadingGrid/>}
  </section>
  <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 md:grid-cols-3">
    {[[HeartPulse,"Health Checked","Every animal is checked for age, weight and overall health before listing."],[ShieldCheck,"Honest Pricing","Price, breed, weight and location are shown clearly — no hidden cost."],[Truck,"Easy Booking","Book online in minutes and confirm directly with the seller."]].map(([Icon,t,d]:any)=>
      <div key={t} className="glass rounded-3xl p-7"><Icon className="gold" size={34}/><h3 className="mt-4 text-xl font-bold">{t}</h3><p className="mt-2 text-white/65">{d}</p></div>)}
  </section>
  <section className="bg-white/[.03] py-16"><div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2">
    <div><p className="gold font-semibold">Guide</p><h2 className="text-4xl font-black">Qurbani Tips</h2>
      <ul className="mt-6 space-y-4 text-white/75">
        {["Choose an animal of correct age: cow/buffalo at least 2 years, goat/sheep at least 1 year.","Check eyes, teeth, legs and skin — the animal should be active and free of visible defects.","Confirm weight, price and delivery terms before booking.","Keep the animal calm, fed and hydrated before Eid day."].map(t=><li key={t} className="flex gap-3"><BadgeCheck className="shrink-0 text-emerald-400"/>{t}</li>)}
      </ul></div>
    <div><p className="gold font-semibold">Breeds</p><h2 className="text-4xl font-black">Top Breeds</h2>
      <div className="mt-6 grid grid-cols-2 gap-4">{["Sahiwal Cow","Black Bengal Goat","Jamunapari Goat","Boer Goat","Deshi Cow","River Buffalo"].map(b=><Link key={b} href={`/animals?search=${encodeURIComponent(b.split(" ")[0])}`} className="glass rounded-2xl p-5 font-semibold hover:border-amber-300/50">{b}</Link>)}</div></div>
  </div></section>
  <section className="mx-auto max-w-7xl px-4 py-16"><div className="rounded-[2rem] bg-gradient-to-r from-emerald-600 to-amber-500 p-10 text-center text-emerald-950">
    <h2 className="text-4xl font-black">How QurbaniHat Works</h2>
    <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-3">{[["1. Browse","Explore animals with price and weight."],["2. Book","Login and submit the booking form."],["3. Confirm","Seller confirms your Qurbani animal."]].map(([t,d])=><div key={t} className="rounded-2xl bg-white/25 p-6"><h3 className="font-black">{t}</h3><p>{d}</p></div>)}</div>
  </div></section>
  <ExtraSections/>
  </>;
}
