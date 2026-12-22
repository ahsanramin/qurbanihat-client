"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Beef, Facebook, Github, Instagram, Linkedin, LogOut, MapPin, Menu, Moon, Scale, Sun, X } from "lucide-react";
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
  const [open, setOpen] = useState(false);
  const links = [["Home","/"],["All Animals","/animals"],["About","/about"],["Blog","/blog"],["Contact","/contact"],["My Profile","/my-profile"]];
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07130d]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-black"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-amber-400 text-emerald-950"><Beef/></span>Qurbani<span className="gold">Hat</span></Link>
        <div className="hidden items-center gap-6 md:flex">{links.map(([l,h])=><Link key={h} className="hover:text-amber-300" href={h}>{l}</Link>)}</div>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle/>
          {session?.user ? <>
            <Link href="/my-profile" className="flex items-center gap-2">
              {session.user.image ? <img src={session.user.image} alt="" className="h-9 w-9 rounded-full object-cover"/> : <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500 font-bold">{session.user.name?.[0]}</span>}
              <span className="max-w-28 truncate">{session.user.name}</span>
            </Link>
            <button className="btn bg-white/10" onClick={async()=>{await signOut(); toast.success("Logged out"); router.push("/");}}><LogOut size={16}/>Logout</button>
          </> : <><Link className="btn bg-white/10" href="/login">Login</Link><Link className="btn bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950" href="/register">Register</Link></>}
        </div>
        <div className="flex items-center gap-2 md:hidden"><ThemeToggle/><button onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button></div>
      </nav>
      {open && <div className="space-y-3 px-4 pb-4 md:hidden">
        {links.map(([l,h])=><Link key={h} className="block" href={h} onClick={()=>setOpen(false)}>{l}</Link>)}
        {session?.user ? <button onClick={async()=>{await signOut(); router.push("/");}}>Logout</button> : <div className="flex gap-2"><Link className="btn bg-white/10" href="/login">Login</Link><Link className="btn bg-amber-400 text-emerald-950" href="/register">Register</Link></div>}
      </div>}
    </header>
  );
}
export function Footer() {
  return <footer className="border-t border-white/10 bg-black/30">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
      <div><h3 className="text-xl font-black">Qurbani<span className="gold">Hat</span></h3><p className="mt-2 text-white/70">Premium livestock booking platform for Qurbani in Bangladesh. Healthy animals, honest prices, easy booking.</p></div>
      <div><h4 className="font-bold">Contact</h4><p className="mt-2 text-white/70">Netrokona, Bangladesh<br/>ahsanramin25@gmail.com<br/>+880 1791-709212</p></div>
      <div><h4 className="font-bold">Follow</h4><div className="mt-3 flex gap-3">
        <a href="https://github.com/ahsanramin" aria-label="GitHub"><Github/></a>
        <a href="https://www.linkedin.com/in/ahsan-labib-ramin" aria-label="LinkedIn"><Linkedin/></a>
        <a href="https://facebook.com/ahsanramin25" aria-label="Facebook"><Facebook/></a>
        <a href="https://instagram.com/ahsanramin25" aria-label="Instagram"><Instagram/></a>
      </div><div className="mt-4 flex flex-wrap gap-4 text-sm text-white/60"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/blog">Blog</Link><Link href="/help">Help / Support</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div><p className="mt-4 text-sm text-white/50">Crafted by Ahsan Labib Ramin</p></div>
    </div>
  </footer>;
}
export function AnimalCard({ animal }: { animal: Animal }) {
  return <article className="glass group overflow-hidden rounded-3xl animate__animated animate__fadeInUp">
    <div className="relative h-56 overflow-hidden"><img src={animal.image} alt={animal.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110"/>
      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">{animal.category}</span>
      <span className="absolute bottom-3 right-3 rounded-full bg-amber-400 px-3 py-1 font-bold text-emerald-950">{taka(animal.price)}</span></div>
    <div className="space-y-2 p-5">
      <h3 className="text-lg font-bold">{animal.name}</h3>
      <p className="text-sm text-white/65">{animal.breed} · {animal.type} · {animal.age}</p>
      <p className="flex items-center gap-4 text-sm text-white/70"><span className="flex items-center gap-1"><MapPin size={15}/>{animal.location}</span><span className="flex items-center gap-1"><Scale size={15}/>{animal.weight}</span></p>
      <Link href={`/animals/${animal.id}`} className="btn mt-2 w-full bg-gradient-to-r from-emerald-500 to-emerald-400 text-emerald-950">View Details</Link>
    </div>
  </article>;
}
export function LoadingGrid(){return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{Array.from({length:8}).map((_,i)=><div key={i} className="h-80 animate-pulse rounded-3xl bg-white/10"/>)}</div>}
