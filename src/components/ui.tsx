"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Beef, Facebook, Github, Instagram, Linkedin, LogOut, Mail, MapPin, Menu, Moon, Phone, Scale, ShieldCheck, Sparkles, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { taka, type Animal } from "@/lib/animals";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  useEffect(() => { setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark"); }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem("qurbanihat-theme", next); } catch {}
  };
  return <button type="button" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Light theme" : "Dark theme"} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-amber-300/40 bg-gradient-to-br from-emerald-500/25 to-amber-400/25 text-amber-300 shadow-[0_0_18px_rgba(233,196,106,.25)] transition hover:scale-105">
    {theme === "dark" ? <Sun size={18}/> : <Moon size={18} className="text-emerald-800"/>}
  </button>;
}
export function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [["Home","/"],["All Animals","/animals"],["About","/about"],["Blog","/blog"],["Contact","/contact"],["My Profile","/my-profile"]];
  const isActive = (h: string) => h === "/" ? pathname === "/" : pathname.startsWith(h);
  const logout = async () => { await signOut(); toast.success("Logged out"); setOpen(false); router.push("/"); };
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07130d]/85 shadow-[0_10px_40px_rgba(0,0,0,.35)] backdrop-blur-xl">
      <div className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 text-emerald-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5"><Sparkles size={13}/> Eid-ul-Adha 2027 booking open — healthy animals, honest prices</span>
          <span className="hidden items-center gap-4 sm:flex"><a href="tel:+8801791709212" className="inline-flex items-center gap-1 hover:underline"><Phone size={13}/>+880 1791-709212</a><a href="mailto:ahsanramin25@gmail.com" className="hidden items-center gap-1 hover:underline md:inline-flex"><Mail size={13}/>ahsanramin25@gmail.com</a></span>
        </div>
      </div>
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-amber-400 text-emerald-950 shadow-[0_0_22px_rgba(52,211,153,.45)] ring-2 ring-amber-300/50 transition group-hover:scale-105"><Beef/></span>
          <span className="leading-none"><span className="block text-xl font-black tracking-tight">Qurbani<span className="gold">Hat</span></span><span className="mt-1 block text-[10px] font-semibold uppercase tracking-[.22em] text-white/55">Livestock Booking</span></span>
        </Link>
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 lg:flex">
          {links.map(([l,h])=><Link key={h} href={h} className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${isActive(h) ? "bg-gradient-to-r from-emerald-500 to-amber-400 text-emerald-950 shadow-[0_4px_16px_rgba(233,196,106,.35)]" : "text-white/75 hover:bg-white/10 hover:text-amber-300"}`}>{l}</Link>)}
        </div>
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <ThemeToggle/>
          {session?.user ? <>
            <Link href="/my-profile" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 transition hover:border-amber-300/50">
              {session.user.image ? <img src={session.user.image} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-amber-300/60"/> : <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 font-black text-emerald-950">{session.user.name?.[0]}</span>}
              <span className="max-w-28 truncate text-sm font-semibold">{session.user.name}</span>
            </Link>
            <button className="btn border border-white/15 bg-white/10 hover:border-red-300/50" onClick={logout}><LogOut size={16}/>Logout</button>
          </> : <><Link className="btn border border-white/15 bg-white/10" href="/login">Login</Link><Link className="btn bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950 shadow-[0_6px_20px_rgba(233,196,106,.35)]" href="/register">Register</Link></>}
        </div>
        <div className="flex shrink-0 items-center gap-2 lg:hidden"><ThemeToggle/><button onClick={()=>setOpen(!open)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10">{open?<X size={19}/>:<Menu size={19}/>}</button></div>
      </nav>
      <div className="h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent"/>
      {open && <div className="mx-auto max-w-7xl px-4 pb-5 lg:hidden">
        <div className="glass space-y-1.5 rounded-3xl p-3">
          {links.map(([l,h])=><Link key={h} href={h} onClick={()=>setOpen(false)} className={`block rounded-2xl px-4 py-2.5 font-semibold transition ${isActive(h) ? "bg-gradient-to-r from-emerald-500 to-amber-400 text-emerald-950" : "hover:bg-white/10"}`}>{l}</Link>)}
          <div className="flex gap-2 pt-2">
            {session?.user ? <button className="btn w-full border border-white/15 bg-white/10" onClick={logout}><LogOut size={16}/>Logout</button> : <><Link className="btn flex-1 border border-white/15 bg-white/10" href="/login" onClick={()=>setOpen(false)}>Login</Link><Link className="btn flex-1 bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950" href="/register" onClick={()=>setOpen(false)}>Register</Link></>}
          </div>
        </div>
      </div>}
    </header>
  );
}
export function Footer() {
  const explore = [["Home","/"],["All Animals","/animals"],["About","/about"],["Blog","/blog"],["My Profile","/my-profile"]];
  const support = [["Contact","/contact"],["Help / Support","/help"],["Privacy Policy","/privacy"],["Terms of Service","/terms"]];
  const socials = [["GitHub","https://github.com/ahsanramin",Github],["LinkedIn","https://www.linkedin.com/in/ahsan-labib-ramin",Linkedin],["Facebook","https://facebook.com/ahsanramin25",Facebook],["Instagram","https://instagram.com/ahsanramin25",Instagram]] as const;
  return <footer className="relative overflow-hidden border-t border-white/10 bg-black/30">
    <div className="h-px bg-gradient-to-r from-transparent via-amber-400/80 to-transparent"/>
    <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl"/>
    <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-amber-400 text-emerald-950 shadow-[0_0_22px_rgba(52,211,153,.4)] ring-2 ring-amber-300/50"><Beef/></span>
          <span className="leading-none"><span className="block text-xl font-black tracking-tight">Qurbani<span className="gold">Hat</span></span><span className="mt-1 block text-[10px] font-semibold uppercase tracking-[.22em] text-white/55">Livestock Booking</span></span>
        </Link>
        <p className="mt-4 text-sm leading-relaxed text-white/70">Premium livestock booking platform for Qurbani in Bangladesh. Healthy animals, honest prices, easy booking.</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-amber-300"><ShieldCheck size={14}/> Health-checked animals</p>
        <div className="mt-5 flex gap-2.5">
          {socials.map(([label,href,Icon])=><a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 transition hover:-translate-y-0.5 hover:border-amber-300/60 hover:text-amber-300"><Icon size={17}/></a>)}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-black uppercase tracking-[.18em]">Explore</h4>
        <div className="mt-3 h-0.5 w-10 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"/>
        <ul className="mt-4 space-y-2.5 text-sm text-white/70">{explore.map(([l,h])=><li key={h}><Link href={h} className="transition hover:text-amber-300">{l}</Link></li>)}</ul>
      </div>
      <div>
        <h4 className="text-sm font-black uppercase tracking-[.18em]">Support</h4>
        <div className="mt-3 h-0.5 w-10 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"/>
        <ul className="mt-4 space-y-2.5 text-sm text-white/70">{support.map(([l,h])=><li key={h}><Link href={h} className="transition hover:text-amber-300">{l}</Link></li>)}</ul>
      </div>
      <div>
        <h4 className="text-sm font-black uppercase tracking-[.18em]">Contact</h4>
        <div className="mt-3 h-0.5 w-10 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"/>
        <ul className="mt-4 space-y-3 text-sm text-white/70">
          <li className="flex items-center gap-2.5"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-amber-300"><MapPin size={15}/></span>Netrokona, Bangladesh</li>
          <li><a href="mailto:ahsanramin25@gmail.com" className="flex items-center gap-2.5 transition hover:text-amber-300"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-amber-300"><Mail size={15}/></span>ahsanramin25@gmail.com</a></li>
          <li><a href="tel:+8801791709212" className="flex items-center gap-2.5 transition hover:text-amber-300"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-amber-300"><Phone size={15}/></span>+880 1791-709212</a></li>
        </ul>
        <Link href="/animals" className="btn mt-5 bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950 shadow-[0_6px_20px_rgba(233,196,106,.3)]">Browse Animals</Link>
      </div>
    </div>
    <div className="relative border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-white/55">
        <p>© {new Date().getFullYear()} QurbaniHat. All rights reserved.</p>
        <p>Crafted by <span className="gold font-bold">Ahsan Labib Ramin</span></p>
      </div>
    </div>
  </footer>;
}
export function AnimalCard({ animal }: { animal: Animal }) {
  return <article className="qh-card group animate__animated animate__fadeInUp">
    <div className="hero-dark relative h-60 overflow-hidden"><img src={animal.image} alt={animal.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/>
      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur">{animal.category}</span>
      <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-xs font-black text-white"><ShieldCheck size={13}/> Verified</span>
      <span className="absolute bottom-3 left-3 rounded-full bg-amber-400 px-3.5 py-1.5 font-black text-emerald-950 shadow-lg">{taka(animal.price)}</span></div>
    <div className="space-y-2.5 p-5">
      <h3 className="text-xl font-black">{animal.name}</h3>
      <p className="text-sm font-semibold text-white/65">{animal.breed} · {animal.type} · {animal.age}</p>
      <p className="flex items-center gap-4 text-sm text-white/70"><span className="flex items-center gap-1"><MapPin size={15} className="text-amber-300"/>{animal.location}</span><span className="flex items-center gap-1"><Scale size={15} className="text-amber-300"/>{animal.weight}</span></p>
      <Link href={`/animals/${animal.id}`} className="btn mt-2 w-full bg-gradient-to-r from-emerald-500 to-amber-400 py-3 font-black text-emerald-950">View Details</Link>
    </div>
  </article>;
}
export function LoadingGrid(){return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{Array.from({length:8}).map((_,i)=><div key={i} className="h-80 animate-pulse rounded-3xl bg-white/10"/>)}</div>}
