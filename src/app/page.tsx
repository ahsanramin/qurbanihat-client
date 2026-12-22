"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck, CalendarCheck, ChevronLeft, ChevronRight, Crown, HeartPulse, MapPin, Pause, Play, Scale, Search, ShieldCheck, Sparkles, Star, Truck, Wallet } from "lucide-react";
import { AnimalCard, LoadingGrid } from "@/components/ui";
import { fetchAnimals, taka, type Animal } from "@/lib/animals";
import { ExtraSections } from "@/components/extra";

const HERO_SIDE = "https://i.ibb.co.com/spzq6K1F/goat1.jpg";
const SLIDES = [
  { id:3, name:"White Sahiwal Cow", tag:"Premium Pick", breed:"Sahiwal", location:"Rajshahi", weight:"320 kg", price:180000, image:"https://i.ibb.co.com/TxfFh3Sh/cow2.jpg" },
  { id:1, name:"Deshi Shahi Cow", tag:"Family Favourite", breed:"Local Deshi", location:"Bogura", weight:"280 kg", price:120000, image:"https://i.ibb.co.com/7dXhMVFm/cow1.webp" },
  { id:7, name:"Golden Goat", tag:"Imported Breed", breed:"Boer", location:"Khulna", weight:"50 kg", price:45000, image:"https://i.ibb.co.com/d4HcC86P/goat7.webp" },
  { id:8, name:"White Buffalo", tag:"Maximum Weight", breed:"Local Buffalo", location:"Barisal", weight:"450 kg", price:200000, image:"https://i.ibb.co.com/Jjpbf4NY/b.jpg" },
  { id:10, name:"Brown Cow Elite", tag:"Elite Collection", breed:"Holstein Mix", location:"Gazipur", weight:"350 kg", price:220000, image:"https://i.ibb.co.com/39B90hp9/10-1.jpg" },
];

export default function Home(){
  const [animals,setAnimals]=useState<Animal[]|null>(null);
  useEffect(()=>{fetchAnimals().then(setAnimals)},[]);
  const featured = animals?.slice(0,4);
  const [slide,setSlide]=useState(0);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{ if(paused) return; const t=setInterval(()=>setSlide(v=>(v+1)%SLIDES.length),4200); return ()=>clearInterval(t); },[paused]);
  const spotlight = SLIDES[slide];
  return <>
  {/* ================= BANNER ================= */}
  <section className="hero-dark relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(70rem_34rem_at_85%_-10%,rgba(245,158,11,.28),transparent_60%),radial-gradient(60rem_30rem_at_0%_110%,rgba(16,185,129,.30),transparent_60%),linear-gradient(135deg,#04120c,#07130d_45%,#0b2417)]"/>
    <div className="absolute inset-0 opacity-[.13] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]"/>
    <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.05fr_.95fr]">
      <div>
        <p className="animate__animated animate__fadeInDown qh-eyebrow"><Sparkles size={15}/> Eid-ul-Adha 2027 · Booking Open</p>
        <h1 className="animate__animated animate__fadeInUp mt-6 text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">Your Qurbani,<br/><span className="qh-grad">booked like a<br/>premium product.</span></h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">Healthy cows, goats, sheep and buffalo from trusted farms across Bangladesh — transparent price, weight, breed and location on every single listing. No haat chaos. No hidden cost.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/animals" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 px-7 py-3.5 text-base text-emerald-950 shadow-[0_16px_40px_rgba(245,158,11,.35)]">Browse Animals <ArrowRight size={19}/></Link>
          <Link href="/register" className="btn glass px-7 py-3.5 text-base">Create Free Account</Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {[["Cow","/animals?type=Cow"],["Goat","/animals?type=Goat"],["Sheep","/animals?type=Sheep"],["Buffalo","/animals?type=Buffalo"],["Under ৳30,000","/animals?sort=price-asc"]].map(([l,h])=>
            <Link key={l} href={h} className="qh-chip text-white/85"><Search size={14} className="text-amber-300"/>{l}</Link>)}
        </div>
        <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/15 rounded-3xl border border-white/15 bg-white/[.06] py-5 text-center backdrop-blur">
          {[["15+","Animals listed"],["11","Districts"],["4","Animal types"]].map(([n,l])=>
            <div key={l} className="px-2"><p className="text-3xl font-black md:text-4xl"><span className="qh-grad">{n}</span></p><p className="mt-1 text-xs font-semibold uppercase tracking-widest text-white/60">{l}</p></div>)}
        </div>
        <p className="mt-6 flex items-center gap-2 text-sm text-white/65"><span className="flex text-amber-300">{Array.from({length:5}).map((_,i)=><Star key={i} size={15} fill="currentColor"/>)}</span> Trusted by Qurbani buyers in Dhaka, Cumilla & Rajshahi</p>
      </div>

      {/* Banner visual */}
      <div className="relative mx-auto w-full max-w-xl">
        <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-emerald-500/30 via-transparent to-amber-400/30 blur-2xl"/>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-amber-300/30 shadow-[0_40px_90px_rgba(0,0,0,.55)]" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
          {SLIDES.map((sl,i)=><img key={sl.id} src={sl.image} alt={sl.name} className={`h-[30rem] w-full object-cover transition-all duration-700 md:h-[34rem] ${i===slide?"relative opacity-100 scale-100":"absolute inset-0 opacity-0 scale-105"}`}/>)}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"/>
          <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-bold text-amber-200 backdrop-blur"><Crown size={14}/> {spotlight.tag}</span>
          <span className="absolute right-5 top-5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-black text-white backdrop-blur">{slide+1} / {SLIDES.length}</span>
          <button aria-label="Previous slide" onClick={()=>setSlide((slide-1+SLIDES.length)%SLIDES.length)} className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition hover:bg-amber-400 hover:text-emerald-950"><ChevronLeft/></button>
          <button aria-label="Next slide" onClick={()=>setSlide((slide+1)%SLIDES.length)} className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition hover:bg-amber-400 hover:text-emerald-950"><ChevronRight/></button>
          <div className="absolute inset-x-5 bottom-24 flex items-center gap-2">
            {SLIDES.map((sl,i)=><button key={sl.id} aria-label={`Slide ${i+1}: ${sl.name}`} onClick={()=>setSlide(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i===slide?"w-12 bg-amber-400":"w-5 bg-white/40 hover:bg-white/70"}`}/>)}
            <button aria-label={paused?"Play carousel":"Pause carousel"} onClick={()=>setPaused(!paused)} className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white backdrop-blur">{paused?<Play size={14}/>:<Pause size={14}/>}</button>
          </div>
          {spotlight && <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-2xl font-black text-white">{spotlight.name}</p>
            <p className="mt-1 flex items-center gap-3 text-sm text-white/75"><span className="flex items-center gap-1"><MapPin size={14}/>{spotlight.location}</span><span className="flex items-center gap-1"><Scale size={14}/>{spotlight.weight}</span><span>{spotlight.breed}</span></p></div>
            <Link href={`/animals/${spotlight.id}`} className="btn bg-amber-400 px-5 py-2.5 font-black text-emerald-950">{taka(spotlight.price)} · Book</Link>
          </div>}
        </div>
        <div className="relative mt-4 grid grid-cols-5 gap-2.5">
          {SLIDES.map((sl,i)=><button key={sl.id} onClick={()=>setSlide(i)} aria-label={sl.name} className={`relative h-16 overflow-hidden rounded-2xl border-2 transition md:h-20 ${i===slide?"border-amber-400 shadow-[0_10px_25px_rgba(245,158,11,.35)]":"border-white/15 opacity-60 hover:opacity-100"}`}><img src={sl.image} alt="" className="h-full w-full object-cover"/></button>)}
        </div>
        <div className="qh-float absolute -left-3 top-10 hidden items-center gap-3 rounded-2xl border border-white/20 bg-[#0a1f14]/90 px-4 py-3 shadow-2xl backdrop-blur sm:flex md:-left-10">
          <span className="qh-icon !h-11 !w-11"><HeartPulse size={22}/></span>
          <span><span className="block text-sm font-black text-white">Health Checked</span><span className="text-xs text-white/60">Age · weight · condition</span></span>
        </div>
        <div className="qh-float2 absolute -right-2 bottom-24 hidden items-center gap-3 rounded-2xl border border-white/20 bg-[#0a1f14]/90 px-4 py-3 shadow-2xl backdrop-blur sm:flex md:-right-8">
          <img src={HERO_SIDE} alt="Black Bengal goat" className="h-11 w-11 rounded-xl object-cover"/>
          <span><span className="block text-sm font-black text-white">Goats from ৳18,000</span><span className="text-xs text-white/60">Black Bengal · Boer · Jamunapari</span></span>
        </div>
        <div className="qh-float absolute -bottom-5 left-8 hidden items-center gap-2 rounded-full border border-amber-300/40 bg-[#0a1f14]/95 px-4 py-2 text-sm font-bold text-amber-200 shadow-2xl sm:flex" style={{animationDelay:"1.2s"}}>
          <BadgeCheck size={16}/> 100% price transparency
        </div>
      </div>
    </div>
    {/* Breed marquee */}
    <div className="relative overflow-hidden border-t border-white/10 bg-black/25 py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="qh-marquee text-sm font-black uppercase tracking-[.25em] text-white/50">
        {[...Array(2)].map((_,k)=><div key={k} className="flex gap-10">{["Sahiwal","Black Bengal","Jamunapari","Boer","Deshi Cow","River Buffalo","Holstein Mix","Deshi Sheep"].map(b=><span key={b} className="flex items-center gap-10">{b}<Sparkles size={14} className="text-amber-400/70"/></span>)}</div>)}
      </div>
    </div>
  </section>

  {/* ================= FEATURED ================= */}
  <section className="qh-band">
    <div className="mx-auto max-w-7xl px-4 py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div><p className="qh-eyebrow"><Crown size={14}/> Handpicked Collection</p>
        <h2 className="qh-title mt-4">Featured <span className="qh-grad">Animals</span></h2>
        <p className="mt-3 max-w-xl text-white/65">Our best listings this season — verified breed, age, weight and location before they ever reach your screen.</p></div>
        <Link href="/animals" className="btn glass">View all 15 animals <ArrowRight size={17}/></Link>
      </div>
      {featured ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map(a=><AnimalCard key={a.id} animal={a}/>)}</div> : <LoadingGrid/>}
    </div>
  </section>

  {/* ================= WHY / TRUST STRIP ================= */}
  <section className="mx-auto max-w-7xl px-4 pb-20">
    <div className="grid gap-6 md:grid-cols-3">
      {[[HeartPulse,"Health Checked","Every animal is checked for age, weight and overall health before listing — eyes, teeth, legs and skin.", "01"],
        [Wallet,"Honest Pricing","Price, breed, weight and location shown clearly on every card. The price you see is the price you discuss.", "02"],
        [Truck,"Easy Booking","Book online in minutes, then confirm directly with the seller. No middleman games, no surprise charges.", "03"]].map(([Icon,t,d,n]:any)=>
        <div key={t} className="qh-card p-8">
          <span className="qh-num absolute right-6 top-4 opacity-70">{n}</span>
          <span className="qh-icon"><Icon size={26}/></span>
          <h3 className="mt-6 text-2xl font-black">{t}</h3>
          <p className="mt-3 leading-relaxed text-white/65">{d}</p>
        </div>)}
    </div>
  </section>

  {/* ================= TIPS + BREEDS ================= */}
  <section className="qh-band">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2">
      <div>
        <p className="qh-eyebrow"><ShieldCheck size={14}/> Buyer Guide</p>
        <h2 className="qh-title mt-4">Qurbani <span className="qh-grad">Tips</span></h2>
        <div className="mt-8 space-y-4">
          {["Choose an animal of correct age: cow/buffalo at least 2 years, goat/sheep at least 1 year.",
            "Check eyes, teeth, legs and skin — the animal should be active and free of visible defects.",
            "Confirm weight, price and delivery terms before booking.",
            "Keep the animal calm, fed and hydrated before Eid day."].map((t,i)=>
            <div key={t} className="qh-card flex items-start gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 font-black text-emerald-950">{i+1}</span>
              <p className="leading-relaxed text-white/80">{t}</p>
            </div>)}
        </div>
      </div>
      <div>
        <p className="qh-eyebrow"><Crown size={14}/> Breed Library</p>
        <h2 className="qh-title mt-4">Top <span className="qh-grad">Breeds</span></h2>
        <div className="mt-8 grid grid-cols-2 gap-4">
          {[["Sahiwal Cow","Premium large breed","https://i.ibb.co.com/TxfFh3Sh/cow2.jpg"],
            ["Black Bengal Goat","Bangladesh's finest goat","https://i.ibb.co.com/spzq6K1F/goat1.jpg"],
            ["Jamunapari Goat","Tall, heavy & healthy","https://i.ibb.co.com/G4w2Bckr/goat5.jpg"],
            ["Boer Goat","Imported meat breed","https://i.ibb.co.com/d4HcC86P/goat7.webp"],
            ["Deshi Cow","Local & trusted","https://i.ibb.co.com/7dXhMVFm/cow1.webp"],
            ["River Buffalo","Maximum weight","https://i.ibb.co.com/Jjpbf4NY/b.jpg"]].map(([b,d,img])=>
            <Link key={b} href={`/animals?search=${encodeURIComponent(b.split(" ")[0])}`} className="hero-dark group relative h-36 overflow-hidden rounded-3xl border border-white/12">
              <img src={img} alt={b} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"/>
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"/>
              <span className="absolute bottom-3 left-4 right-3"><span className="block font-black text-white">{b}</span><span className="text-xs text-white/70">{d}</span></span>
              <ArrowRight size={17} className="absolute right-3 top-3 text-amber-300 opacity-0 transition group-hover:opacity-100"/>
            </Link>)}
        </div>
      </div>
    </div>
  </section>

  {/* ================= HOW IT WORKS ================= */}
  <section className="mx-auto max-w-7xl px-4 py-20">
    <div className="hero-dark relative overflow-hidden rounded-[2.5rem] border border-amber-300/25 bg-[radial-gradient(50rem_20rem_at_80%_0%,rgba(245,158,11,.25),transparent_60%),linear-gradient(130deg,#0a2a1a,#07130d_55%,#123524)] p-8 text-white md:p-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="qh-eyebrow"><CalendarCheck size={14}/> Simple Process</p>
        <h2 className="qh-title mt-4">How QurbaniHat <span className="qh-grad">Works</span></h2></div>
        <p className="max-w-sm text-white/65">From browsing to seller confirmation in three clean steps — built for families, not haat crowds.</p>
      </div>
      <div className="relative mt-12 grid gap-6 md:grid-cols-3">
        <div className="absolute left-0 right-0 top-10 hidden border-t-2 border-dashed border-amber-300/30 md:block"/>
        {[["Browse","Explore animals with price, weight, breed and district — filter by type or sort by price."],
          ["Book","Login and submit the booking form with your name, phone and address in under two minutes."],
          ["Confirm","The seller confirms your Qurbani animal directly. Your booking is saved and tracked."]].map(([t,d],i)=>
          <div key={t} className="relative rounded-3xl border border-white/15 bg-white/[.07] p-7 backdrop-blur">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-amber-400 text-xl font-black text-emerald-950 shadow-[0_14px_30px_rgba(245,158,11,.35)]">{i+1}</span>
            <h3 className="mt-5 text-2xl font-black">{t}</h3><p className="mt-2 leading-relaxed text-white/70">{d}</p>
          </div>)}
      </div>
      <Link href="/animals" className="btn mt-10 bg-gradient-to-r from-emerald-400 to-amber-400 px-7 py-3.5 text-emerald-950">Start Browsing <ArrowRight size={18}/></Link>
    </div>
  </section>

  <ExtraSections/>
  </>;
}
