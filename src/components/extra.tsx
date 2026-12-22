import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, BookOpen, Check, Crown, Leaf, Mail, MapPin, Phone, Quote, ShieldCheck, Star, TrendingUp, Users } from "lucide-react";

const Head = ({ eyebrow, title, grad, desc }: { eyebrow: string; title: string; grad: string; desc?: string }) => (
  <div className="mb-12 max-w-3xl">
    <p className="qh-eyebrow">{eyebrow}</p>
    <h2 className="qh-title mt-4">{title} <span className="qh-grad">{grad}</span></h2>
    {desc && <p className="mt-4 text-lg leading-relaxed text-white/65">{desc}</p>}
  </div>
);
const Wrap = ({ children, band }: { children: React.ReactNode; band?: boolean }) => (
  <section className={band ? "qh-band" : ""}><div className="mx-auto max-w-7xl px-4 py-20">{children}</div></section>
);

export function ExtraSections(){return <>
{/* Categories */}
<Wrap>
  <Head eyebrow="Categories" title="Browse by" grad="Category" desc="Four animal families, one clean catalogue. Pick a category and compare breed, weight and price side by side."/>
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {[["Cow","Large Animal","from ৳1,20,000","https://i.ibb.co.com/7dXhMVFm/cow1.webp","5 listings"],
      ["Goat","Small Animal","from ৳18,000","https://i.ibb.co.com/spzq6K1F/goat1.jpg","5 listings"],
      ["Sheep","Small Animal","from ৳20,000","https://i.ibb.co.com/jkg0rgD0/sheep1.webp","3 listings"],
      ["Buffalo","Large Animal","from ৳2,00,000","https://i.ibb.co.com/Jjpbf4NY/b.jpg","2 listings"]].map(([t,c,p,img,n])=>(
      <Link key={t} href={`/animals?type=${t}`} className="hero-dark group relative h-80 overflow-hidden rounded-[1.75rem] border border-white/12 shadow-[0_24px_55px_rgba(0,0,0,.3)]">
        <img src={img} alt={t} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"/>
        <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur">{n}</span>
        <span className="absolute inset-x-5 bottom-5">
          <span className="text-xs font-black uppercase tracking-[.2em] text-amber-300">{c}</span>
          <span className="mt-1 flex items-center justify-between text-3xl font-black text-white">{t}<span className="grid h-10 w-10 place-items-center rounded-full bg-amber-400 text-emerald-950 transition group-hover:rotate-[-35deg]"><ArrowRight size={18}/></span></span>
          <span className="mt-1 block font-semibold text-white/75">{p}</span>
        </span>
      </Link>))}
  </div>
</Wrap>

{/* Experts */}
<Wrap band>
  <Head eyebrow="Top Experts" title="Meet Our Livestock" grad="Experts" desc="The people behind every verified listing — health, breed and booking quality, checked by humans."/>
  <div className="grid gap-6 md:grid-cols-3">
    {[["Farm Quality Team","Animal health & weight verification","Eyes, teeth, legs, skin and live weight are checked before any animal is listed on QurbaniHat."],
      ["Breed Specialists","Sahiwal, Boer, Black Bengal guidance","Confused between breeds? Our specialists explain meat yield, age and value for your budget."],
      ["Booking Support","Seller confirmation & delivery help","From booking form to seller confirmation, a real person follows up until your animal is secured."]].map(([t,d,long],i)=>(
      <div key={t} className="qh-card p-8">
        <span className="qh-num absolute right-6 top-4">0{i+1}</span>
        <span className="qh-icon"><Award size={26}/></span>
        <h3 className="mt-6 text-2xl font-black">{t}</h3>
        <p className="gold mt-1 font-semibold">{d}</p>
        <p className="mt-3 leading-relaxed text-white/65">{long}</p>
        <p className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-400"><BadgeCheck size={17}/> Verified QurbaniHat team</p>
      </div>))}
  </div>
</Wrap>

{/* Trust + Impact */}
<Wrap>
  <Head eyebrow="Trust & Impact" title="Why Clients" grad="Trust Us" desc="A SaaS-grade booking experience for one of the most emotional purchases of the year."/>
  <div className="grid gap-6 md:grid-cols-3">
    {[[ShieldCheck,"Verified Listings","Breed, age, weight and location shown before booking — nothing is hidden behind a phone call."],
      [BadgeCheck,"Transparent Price","No hidden charge in the listing price. Compare 15 animals across 11 districts in seconds."],
      [Users,"Real Support","Direct contact for booking confirmation, with a named admin accountable for the platform."]].map(([Icon,t,d]:any)=>(
      <div key={t} className="qh-card p-8"><span className="qh-icon"><Icon size={26}/></span>
        <h3 className="mt-6 text-2xl font-black">{t}</h3><p className="mt-3 leading-relaxed text-white/65">{d}</p></div>))}
  </div>
  <div className="hero-dark relative mt-8 overflow-hidden rounded-[2rem] border border-amber-300/25 bg-[radial-gradient(40rem_16rem_at_85%_0%,rgba(245,158,11,.22),transparent_60%),linear-gradient(130deg,#0a2a1a,#07130d)] p-8 text-white md:p-10">
    <p className="text-sm font-black uppercase tracking-[.25em] text-amber-300">Our Impact in Numbers</p>
    <div className="mt-8 grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
      {[["15+","Animals Listed"],["11","Districts Covered"],["4","Animal Types"],["100%","Price Transparency"]].map(([n,l])=>(
        <div key={l}><TrendingUp className="mx-auto text-amber-300"/>
        <p className="mt-3 text-5xl font-black"><span className="qh-grad">{n}</span></p>
        <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-white/60">{l}</p></div>))}
    </div>
  </div>
</Wrap>

{/* Testimonials */}
<Wrap band>
  <Head eyebrow="Testimonials" title="What Buyers" grad="Say"/>
  <div className="grid gap-6 md:grid-cols-3">
    {[["The weight and price were exactly as listed. Booking took two minutes.","Qurbani buyer","Dhaka"],
      ["Healthy goat, honest seller, smooth confirmation.","Qurbani buyer","Cumilla"],
      ["Best part is comparing breeds and prices in one place.","Qurbani buyer","Rajshahi"]].map(([q,n,city])=>(
      <figure key={city} className="qh-card p-8">
        <Quote className="gold" size={30}/>
        <div className="mt-4 flex text-amber-300">{Array.from({length:5}).map((_,i)=><Star key={i} size={17} fill="currentColor"/>)}</div>
        <blockquote className="mt-4 text-lg leading-relaxed text-white/85">“{q}”</blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 font-black text-emerald-950">{city[0]}</span>
          <span><span className="block font-bold">{n}</span><span className="text-sm text-white/55">{city}, Bangladesh</span></span>
        </figcaption>
      </figure>))}
  </div>
</Wrap>

{/* Articles */}
<Wrap>
  <Head eyebrow="Latest Tips & Articles" title="Qurbani" grad="Knowledge" desc="Short, practical guides so your family chooses with confidence."/>
  <div className="grid gap-6 md:grid-cols-3">
    {[["How to check a healthy cow","Eyes, teeth, legs and skin checks before booking.","https://i.ibb.co.com/ynpsnZ59/cow4.jpg","Health Guide"],
      ["Goat age guide","Why age matters for a valid Qurbani animal.","https://i.ibb.co.com/G4w2Bckr/goat5.jpg","Age Guide"],
      ["Weight vs price","How to compare value across breeds and districts.","https://i.ibb.co.com/TxpG74XF/14.webp","Value Guide"]].map(([t,d,img,tag])=>(
      <Link key={t} href="/blog" className="qh-card group">
        <span className="relative block h-52 overflow-hidden">
          <img src={img} alt={t} className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
          <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur">{tag}</span>
        </span>
        <span className="block p-7">
          <BookOpen className="gold"/>
          <span className="mt-3 block text-xl font-black">{t}</span>
          <span className="mt-2 block leading-relaxed text-white/65">{d}</span>
          <span className="mt-4 flex items-center gap-1.5 font-bold text-amber-300">Read article <ArrowRight size={16}/></span>
        </span>
      </Link>))}
  </div>
</Wrap>

{/* Plans */}
<Wrap band>
  <Head eyebrow="Choose Your Plan" title="Booking" grad="Plans" desc="Start free. Upgrade only if you want priority confirmation and dedicated support."/>
  <div className="grid items-stretch gap-6 md:grid-cols-3">
    {[["Basic","Free","For browsing & first booking",["Browse all animals","Price comparison","Booking form"],false],
      ["Premium","৳499","Most popular for families",["Priority seller confirmation","Health report","Delivery coordination"],true],
      ["Family","৳999","For multiple animals",["Multiple animal booking","Dedicated support","Eid-day reminder"],false]].map(([t,p,sub,features,hot]:any)=>(
      <div key={t} className={`relative rounded-[2rem] p-8 ${hot?"bg-gradient-to-b from-emerald-500 via-emerald-400 to-amber-400 text-emerald-950 shadow-[0_35px_80px_rgba(245,158,11,.35)] md:-my-4 md:py-12":"qh-card"}`}>
        {hot && <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-emerald-950 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-amber-300"><Crown size={13}/> Most Popular</span>}
        <h3 className="text-xl font-black uppercase tracking-widest">{t}</h3>
        <p className="mt-4 text-5xl font-black">{p}</p>
        <p className={`mt-2 ${hot?"text-emerald-900/80":"text-white/60"}`}>{sub}</p>
        <ul className="mt-7 space-y-3">{features.map((f:string)=>(
          <li key={f} className="flex items-center gap-2.5 font-semibold"><span className={`grid h-6 w-6 place-items-center rounded-full ${hot?"bg-emerald-950 text-amber-300":"bg-emerald-500/20 text-emerald-400"}`}><Check size={14}/></span>{f}</li>))}</ul>
        <Link href="/animals" className={`btn mt-8 w-full py-3.5 ${hot?"bg-emerald-950 text-white":"bg-gradient-to-r from-emerald-500 to-amber-400 text-emerald-950"}`}>Get Started <ArrowRight size={17}/></Link>
      </div>))}
  </div>
</Wrap>

{/* Admin */}
<Wrap>
  <Head eyebrow="Meet the Admin" title="Built & Managed" grad="By"/>
  <div className="qh-card grid overflow-hidden md:grid-cols-[.85fr_1.15fr]">
    <div className="relative min-h-80 bg-[radial-gradient(24rem_16rem_at_50%_0%,rgba(245,158,11,.3),transparent_65%),linear-gradient(160deg,#0d2f1e,#07130d)]">
      <img src="https://ahsans-labib-ramin-portfolio.vercel.app/banner.webp?v=4" alt="Ahsan Labib Ramin" className="absolute inset-0 h-full w-full object-contain"/>
      <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3.5 py-1.5 text-xs font-bold text-amber-200 backdrop-blur">Netrokona, Bangladesh</span>
    </div>
    <div className="p-8 md:p-12">
      <span className="qh-icon"><Leaf size={24}/></span>
      <h3 className="mt-6 text-4xl font-black">Ahsan Labib <span className="qh-grad">Ramin</span></h3>
      <p className="gold mt-2 font-bold uppercase tracking-widest">Admin & Full-Stack Developer</p>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">Full-stack web developer from Netrokona, Bangladesh. Builder of QurbaniHat with Next.js, NestJS, TypeScript and Tailwind CSS v4 — the same hands that verify your booking.</p>
      <div className="mt-6 flex flex-wrap gap-2">{["Next.js","NestJS","TypeScript","Tailwind v4","Better Auth"].map(s=><span key={s} className="qh-chip">{s}</span>)}</div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="btn bg-gradient-to-r from-emerald-400 to-amber-400 px-6 py-3 text-emerald-950" href="https://ahsans-labib-ramin-portfolio.vercel.app">Portfolio <ArrowRight size={16}/></a>
        <a className="btn glass px-6 py-3" href="https://github.com/ahsanramin">GitHub</a>
      </div>
    </div>
  </div>
</Wrap>

{/* CTA + Contact */}
<section className="mx-auto max-w-7xl px-4 pb-20">
  <div className="hero-dark relative overflow-hidden rounded-[2.5rem] border border-amber-300/30">
    <img src="https://i.ibb.co.com/39B90hp9/10-1.jpg" alt="" className="absolute inset-0 h-full w-full object-cover"/>
    <div className="absolute inset-0 bg-gradient-to-r from-[#04120c]/95 via-[#07130d]/85 to-emerald-900/40"/>
    <div className="relative p-10 text-white md:p-16">
      <p className="qh-eyebrow">Eid-ul-Adha 2027</p>
      <h2 className="qh-title mt-5 max-w-2xl">Ready to Book Your <span className="qh-grad">Qurbani Animal?</span></h2>
      <p className="mt-4 max-w-xl text-lg text-white/75">Browse verified listings and submit your booking in minutes — before the best animals are gone.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/animals" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 px-7 py-3.5 text-emerald-950">Browse Animals <ArrowRight size={18}/></Link>
        <Link href="/contact" className="btn border border-white/30 bg-white/10 px-7 py-3.5 text-white backdrop-blur">Talk to Us</Link>
      </div>
    </div>
  </div>
  <div className="mt-6 grid gap-5 md:grid-cols-3">
    {[[Mail,"Email","ahsanramin25@gmail.com","mailto:ahsanramin25@gmail.com"],
      [Phone,"Phone / WhatsApp","+880 1791-709212","tel:+8801791709212"],
      [MapPin,"Location","Netrokona, Bangladesh","/contact"]].map(([Icon,t,d,href]:any)=>(
      <a key={t} href={href} className="qh-card flex items-center gap-4 p-6">
        <span className="qh-icon shrink-0"><Icon size={23}/></span>
        <span><span className="block text-sm font-black uppercase tracking-widest text-white/55">{t}</span>
        <span className="mt-0.5 block font-bold">{d}</span></span>
        <ArrowRight size={17} className="ml-auto shrink-0 text-amber-300"/>
      </a>))}
  </div>
</section>
</>}
