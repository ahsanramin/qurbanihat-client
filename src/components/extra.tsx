import Link from "next/link";
import { Award, BadgeCheck, Beef, BookOpen, Check, Crown, Leaf, Mail, MapPin, Phone, Rabbit, ShieldCheck, Star, TrendingUp, Users } from "lucide-react";
const Section=({eyebrow,title,children}:{eyebrow:string;title:string;children:React.ReactNode})=>
<section className="mx-auto max-w-7xl px-4 py-16"><p className="gold font-semibold">{eyebrow}</p><h2 className="mb-10 text-4xl font-black">{title}</h2>{children}</section>;
export function ExtraSections(){return <>
<Section eyebrow="Categories" title="Browse by Category">
 <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
  {[["Cow","Large Animal · from ৳1,20,000",Beef],["Goat","Small Animal · from ৳18,000",Rabbit],["Sheep","Small Animal · from ৳20,000",Leaf],["Buffalo","Large Animal · from ৳2,00,000",Crown]].map(([t,d,Icon]:any)=>
  <Link key={t} href={`/animals?type=${t}`} className="glass rounded-3xl p-7 transition hover:-translate-y-1 hover:border-amber-300/50"><Icon className="gold" size={36}/><h3 className="mt-4 text-2xl font-black">{t}</h3><p className="text-white/60">{d}</p></Link>)}
 </div>
</Section>
<Section eyebrow="Top Experts" title="Meet Our Livestock Experts">
 <div className="grid gap-6 md:grid-cols-3">
  {[["Farm Quality Team","Animal health & weight verification"],["Breed Specialists","Sahiwal, Boer, Black Bengal guidance"],["Booking Support","Seller confirmation & delivery help"]].map(([t,d])=>
  <div key={t} className="glass rounded-3xl p-7"><Award className="gold" size={34}/><h3 className="mt-4 text-xl font-black">{t}</h3><p className="mt-2 text-white/65">{d}</p></div>)}
 </div>
</Section>
<section className="bg-white/[.03]"><Section eyebrow="Trust" title="Why Clients Trust Us">
 <div className="grid gap-6 md:grid-cols-3">
  {[[ShieldCheck,"Verified Listings","Breed, age, weight and location shown before booking."],[BadgeCheck,"Transparent Price","No hidden charge in the listing price."],[Users,"Real Support","Direct contact for booking confirmation."]].map(([Icon,t,d]:any)=>
  <div key={t} className="glass rounded-3xl p-7"><Icon className="text-emerald-400" size={34}/><h3 className="mt-4 text-xl font-black">{t}</h3><p className="mt-2 text-white/65">{d}</p></div>)}
 </div>
 <div className="mt-10 grid grid-cols-2 gap-4 text-center lg:grid-cols-4">
  {[["15+","Animals Listed"],["11","Districts Covered"],["4","Animal Types"],["100%","Price Transparency"]].map(([n,l])=><div key={l} className="glass rounded-3xl p-7"><TrendingUp className="mx-auto gold"/><p className="mt-2 text-4xl font-black">{n}</p><p className="text-white/60">{l}</p></div>)}
 </div>
</Section></section>
<Section eyebrow="Testimonials" title="What Buyers Say">
 <div className="grid gap-6 md:grid-cols-3">
  {[["The weight and price were exactly as listed. Booking took two minutes.","Qurbani buyer, Dhaka"],["Healthy goat, honest seller, smooth confirmation.","Qurbani buyer, Cumilla"],["Best part is comparing breeds and prices in one place.","Qurbani buyer, Rajshahi"]].map(([q,n])=>
  <figure key={n} className="glass rounded-3xl p-7"><div className="flex text-amber-300">{Array.from({length:5}).map((_,i)=><Star key={i} size={17} fill="currentColor"/>)}</div><blockquote className="mt-4 text-white/80">“{q}”</blockquote><figcaption className="mt-4 text-sm text-white/55">{n}</figcaption></figure>)}
 </div>
</Section>
<Section eyebrow="Latest Tips & Articles" title="Qurbani Knowledge">
 <div className="grid gap-6 md:grid-cols-3">
  {[["How to check a healthy cow","Eyes, teeth, legs and skin checks before booking."],["Goat age guide","Why age matters for a valid Qurbani animal."],["Weight vs price","How to compare value across breeds and districts."]].map(([t,d])=>
  <Link key={t} href="/blog" className="glass rounded-3xl p-7 hover:border-amber-300/50"><BookOpen className="gold"/><h3 className="mt-4 text-xl font-black">{t}</h3><p className="mt-2 text-white/65">{d}</p></Link>)}
 </div>
</Section>
<section className="bg-white/[.03]"><Section eyebrow="Choose Your Plan" title="Booking Plans">
 <div className="grid gap-6 md:grid-cols-3">
  {[["Basic","Free",["Browse all animals","Price comparison","Booking form"]],["Premium","৳499",["Priority seller confirmation","Health report","Delivery coordination"]],["Family","৳999",["Multiple animal booking","Dedicated support","Eid-day reminder"]]].map(([t,p,features]:any,i)=>
  <div key={t} className={`rounded-3xl p-8 ${i===1?"bg-gradient-to-b from-emerald-500 to-amber-500 text-emerald-950":"glass"}`}>
   <h3 className="text-xl font-black">{t}</h3><p className="my-4 text-4xl font-black">{p}</p>
   <ul className="space-y-2">{features.map((f:string)=><li key={f} className="flex gap-2"><Check size={18}/>{f}</li>)}</ul>
   <Link href="/animals" className={`btn mt-7 w-full ${i===1?"bg-emerald-950 text-white":"bg-white/10"}`}>Get Started</Link>
  </div>)}
 </div>
</Section></section>
<Section eyebrow="Meet the Admin" title="Built & Managed By">
 <div className="glass flex flex-col items-center gap-7 rounded-[2rem] p-9 text-center md:flex-row md:text-left">
  <img src="https://ahsans-labib-ramin-portfolio.vercel.app/banner.webp?v=4" alt="Ahsan Labib Ramin" className="h-44 w-44 rounded-3xl object-contain bg-black/30"/>
  <div><h3 className="text-3xl font-black">Ahsan Labib Ramin</h3><p className="gold font-semibold">Admin & Full-Stack Developer</p>
  <p className="mt-3 max-w-2xl text-white/70">Full-stack web developer from Netrokona, Bangladesh. Builder of QurbaniHat with Next.js, NestJS, TypeScript and Tailwind CSS v4.</p>
  <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start"><a className="btn bg-white/10" href="https://ahsans-labib-ramin-portfolio.vercel.app">Portfolio</a><a className="btn bg-white/10" href="https://github.com/ahsanramin">GitHub</a></div></div>
 </div>
</Section>
<section className="mx-auto max-w-7xl px-4 pb-16">
 <div className="rounded-[2rem] bg-gradient-to-r from-emerald-600 to-amber-500 p-10 text-center text-emerald-950">
  <h2 className="text-4xl font-black">Ready to Book Your Qurbani Animal?</h2>
  <p className="mx-auto mt-3 max-w-xl">Browse verified listings and submit your booking in minutes.</p>
  <Link href="/animals" className="btn mt-7 bg-emerald-950 text-white">Browse Animals</Link>
 </div>
 <div className="glass mt-8 grid gap-6 rounded-[2rem] p-9 md:grid-cols-3">
  <div><Mail className="gold"/><h3 className="mt-3 font-black">Email</h3><p className="text-white/65">ahsanramin25@gmail.com</p></div>
  <div><Phone className="gold"/><h3 className="mt-3 font-black">Phone / WhatsApp</h3><p className="text-white/65">+880 1791-709212</p></div>
  <div><MapPin className="gold"/><h3 className="mt-3 font-black">Location</h3><p className="text-white/65">Netrokona, Bangladesh</p></div>
 </div>
</section>
</>}
