"use client";
import Link from "next/link";
import { toast } from "sonner";
export function PageShell({eyebrow,title,children}:{eyebrow:string;title:string;children:React.ReactNode}){
 return <div className="mx-auto max-w-5xl px-4 py-16 animate__animated animate__fadeInUp"><p className="gold font-semibold">{eyebrow}</p><h1 className="mb-8 text-5xl font-black">{title}</h1>{children}</div>;
}
export function ContactForm(){
 return <form className="glass space-y-3 rounded-3xl p-7" onSubmit={e=>{e.preventDefault();(e.target as HTMLFormElement).reset();toast.success("Message sent! We will reply soon.");}}>
  <input required className="input" placeholder="Your name"/><input required type="email" className="input" placeholder="Email"/>
  <input className="input" placeholder="Subject"/><textarea required className="input" rows={5} placeholder="Message"/>
  <button className="btn bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950">Send Message</button></form>;
}
export const articles=[
 ["How to check a healthy cow","Check bright eyes, clean teeth, strong legs, smooth skin and active movement. Avoid animals with visible defects, wounds or weakness."],
 ["Goat age guide for Qurbani","A goat or sheep should be at least one year old. Black Bengal and Jamunapari are popular choices in Bangladesh."],
 ["Weight vs price: compare smartly","Compare price per kg across breed and district, but remember health, age and meat quality matter more than weight alone."],
];
export function BlogList(){return <div className="grid gap-6 md:grid-cols-3">{articles.map(([t,d])=><article key={t} className="glass rounded-3xl p-7"><h2 className="text-xl font-black">{t}</h2><p className="mt-3 leading-7 text-white/70">{d}</p></article>)}</div>}
export function Faq(){return <div className="space-y-4">{[
 ["How do I book an animal?","Create an account, open an animal details page, fill the booking form and submit."],
 ["Is login required?","Yes, booking and profile pages require login. Browsing is public."],
 ["How is price decided?","Price depends on breed, weight, age and location, shown on every card."],
 ["Can I update my profile?","Yes, from My Profile → Update Information you can change name and photo."],
].map(([q,a])=><details key={q} className="glass rounded-2xl p-6"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-white/70">{a}</p></details>)}</div>}
export function AdminCard(){return <div className="glass mt-10 flex flex-col items-center gap-6 rounded-3xl p-8 text-center md:flex-row md:text-left">
 <img src="https://ahsans-labib-ramin-portfolio.vercel.app/banner.webp?v=4" alt="Ahsan Labib Ramin" className="h-36 w-36 rounded-3xl object-contain bg-black/30"/>
 <div><h2 className="text-2xl font-black">Meet the Admin</h2><p className="gold font-semibold">Ahsan Labib Ramin — Admin & Developer</p>
 <p className="mt-2 text-white/70">Full-stack developer from Netrokona, Bangladesh.</p>
 <Link href="/contact" className="btn mt-4 bg-white/10">Contact Admin</Link></div></div>}
