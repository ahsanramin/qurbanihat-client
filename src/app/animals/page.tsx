"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowDownWideNarrow, ArrowUpNarrowWide, BadgeCheck, Beef, LayoutGrid, List, MapPin, RotateCcw, Search, ShieldCheck, SlidersHorizontal, Sparkles, Truck, Wallet } from "lucide-react";
import { AnimalCard, LoadingGrid } from "@/components/ui";
import { fetchAnimals, localAnimals, taka, type Animal } from "@/lib/animals";

const types = ["All", "Cow", "Goat", "Sheep", "Buffalo"];
const sorts = [
  { value: "default", label: "Featured", icon: Sparkles },
  { value: "price-asc", label: "Price: Low to High", icon: ArrowUpNarrowWide },
  { value: "price-desc", label: "Price: High to Low", icon: ArrowDownWideNarrow },
];

function AnimalsInner() {
  const sp = useSearchParams();
  const [animals, setAnimals] = useState<Animal[] | null>(null);
  const [sort, setSort] = useState("default");
  const [type, setType] = useState("All");
  const [search, setSearch] = useState(sp.get("search") || "");
  const [view, setView] = useState<"grid" | "list">("grid");

  useEffect(() => {
    setAnimals(null);
    const q = new URLSearchParams({ sort, type, search });
    fetchAnimals("?" + q).then(setAnimals);
  }, [sort, type, search]);

  const stats = useMemo(() => ({
    total: localAnimals.length,
    districts: new Set(localAnimals.map(a => a.location)).size,
    types: new Set(localAnimals.map(a => a.type)).size,
    from: Math.min(...localAnimals.map(a => a.price)),
  }), []);
  const countFor = (t: string) => t === "All" ? localAnimals.length : localAnimals.filter(a => a.type === t).length;
  const clear = () => { setSearch(""); setType("All"); setSort("default"); };
  const filtered = search || type !== "All" || sort !== "default";

  return <div className="qh-band">
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-12">
      {/* Hero */}
      <section className="hero-dark relative overflow-hidden rounded-[2.5rem] border border-amber-300/25 bg-[radial-gradient(50rem_24rem_at_10%_0%,rgba(16,185,129,.35),transparent_60%),radial-gradient(40rem_20rem_at_95%_100%,rgba(245,158,11,.28),transparent_60%),linear-gradient(140deg,#0a2e1f,#07130d_65%)] px-6 py-12 shadow-[0_35px_80px_rgba(0,0,0,.35)] sm:px-10">
        <div className="pointer-events-none absolute inset-0 opacity-[.14] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:44px_44px]"/>
        <div className="relative grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <span className="qh-eyebrow"><Beef size={14}/> Premium Marketplace</span>
            <h1 className="mt-5 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">All Animals,<br/><span className="qh-grad">ready for Qurbani.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">Health-checked cows, goats, sheep and buffalo from trusted sellers across Bangladesh — transparent prices, honest weights, booking in minutes.</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {types.slice(1).map(t => <button key={t} onClick={() => setType(t)} className="qh-chip bg-white/5 text-white">{t}s <span className="text-amber-300">{countFor(t)}</span></button>)}
              <span className="qh-chip bg-white/5 text-white">From <span className="text-amber-300">{taka(stats.from)}</span></span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[[`${stats.total}+`, "Animals listed"], [`${stats.districts}`, "Districts"], [`${stats.types}`, "Animal types"]].map(([v, l]) =>
              <div key={l} className="glass rounded-3xl p-4 text-center"><p className="text-3xl font-black text-amber-300">{v}</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/65">{l}</p></div>)}
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="qh-card mt-8 p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-300" size={19}/>
            <input className="input rounded-full py-3.5 pl-12 pr-4 text-base" placeholder="Search name, breed, location…" value={search} onChange={e => setSearch(e.target.value)} aria-label="Search animals"/>
          </label>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 text-sm font-bold text-white/60 sm:flex"><SlidersHorizontal size={16}/> Sort</span>
            <select className="input rounded-full py-3 md:w-56 [&>option]:text-black" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort animals">
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <div className="flex shrink-0 rounded-full border border-white/15 bg-white/5 p-1">
              <button onClick={() => setView("grid")} aria-label="Grid view" className={`grid h-9 w-9 place-items-center rounded-full transition ${view === "grid" ? "bg-gradient-to-r from-emerald-500 to-amber-400 text-emerald-950" : "text-white/60"}`}><LayoutGrid size={17}/></button>
              <button onClick={() => setView("list")} aria-label="List view" className={`grid h-9 w-9 place-items-center rounded-full transition ${view === "list" ? "bg-gradient-to-r from-emerald-500 to-amber-400 text-emerald-950" : "text-white/60"}`}><List size={17}/></button>
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {types.map(t => <button key={t} onClick={() => setType(t)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${type === t ? "bg-gradient-to-r from-emerald-500 to-amber-400 text-emerald-950 shadow-[0_6px_18px_rgba(233,196,106,.35)]" : "border border-white/15 bg-white/5 text-white/70 hover:border-amber-300/60 hover:text-amber-300"}`}>{t} <span className="opacity-70">({countFor(t)})</span></button>)}
          <span className="mx-1 hidden h-6 w-px bg-white/15 sm:block"/>
          {sorts.map(s => <button key={s.value} onClick={() => setSort(s.value)} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${sort === s.value ? "border border-amber-300/70 bg-amber-400/15 text-amber-300" : "border border-white/10 text-white/55 hover:text-amber-300"}`}><s.icon size={15}/>{s.label}</button>)}
          {filtered && <button onClick={clear} className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold text-red-300 transition hover:bg-red-400/10"><RotateCcw size={15}/> Clear filters</button>}
        </div>
      </section>

      {/* Results */}
      <div className="mb-6 mt-10 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="gold text-sm font-black uppercase tracking-[.2em]">{type === "All" ? "Every listing" : `${type} collection`}</p>
          <h2 className="mt-1 text-3xl font-black sm:text-4xl">{animals ? `${animals.length} animal${animals.length === 1 ? "" : "s"} found` : "Loading animals…"}</h2>
        </div>
        {search && <p className="glass rounded-full px-4 py-2 text-sm font-semibold">Results for “<span className="gold">{search}</span>”</p>}
      </div>

      {animals ? animals.length ?
        <div className={view === "grid" ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "mx-auto grid max-w-3xl gap-6"}>
          {animals.map(a => <AnimalCard key={a.id} animal={a}/>)}
        </div>
        : <div className="qh-card px-6 py-20 text-center">
            <span className="qh-icon mx-auto"><Search size={26}/></span>
            <h3 className="mt-6 text-3xl font-black">No animals match your search</h3>
            <p className="mx-auto mt-3 max-w-md text-white/65">Try a different name, breed or district — or clear the filters to see every listing again.</p>
            <button onClick={clear} className="btn mt-7 bg-gradient-to-r from-emerald-400 to-amber-400 px-7 py-3 font-black text-emerald-950"><RotateCcw size={17}/> Clear all filters</button>
          </div>
        : <LoadingGrid/>}

      {/* Trust strip */}
      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[[ShieldCheck, "Health Checked", "Every animal is verified before listing."], [Wallet, "Transparent Price", "The price you see is the price you pay."], [BadgeCheck, "Seller Confirmation", "Booking confirmed directly by the seller."], [Truck, "Delivery Support", "Guidance for safe transport to your home."]].map(([Icon, t, d]: any) =>
          <div key={t} className="qh-card flex gap-4 p-5"><span className="qh-icon shrink-0"><Icon size={22}/></span><div><h3 className="font-black">{t}</h3><p className="mt-1 text-sm leading-relaxed text-white/65">{d}</p></div></div>)}
      </section>

      {/* CTA */}
      <section className="hero-dark relative mt-10 overflow-hidden rounded-[2.5rem] border border-amber-300/25 bg-[radial-gradient(40rem_18rem_at_85%_0%,rgba(245,158,11,.3),transparent_60%),linear-gradient(130deg,#0a2e1f,#07130d)] px-6 py-12 text-center sm:px-10">
        <MapPin className="mx-auto text-amber-300" size={30}/>
        <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-black leading-tight">Can’t find the right animal <span className="qh-grad">near you?</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">Tell us your district and budget — we will help you find a healthy Qurbani animal that fits.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn bg-gradient-to-r from-emerald-400 to-amber-400 px-7 py-3.5 font-black text-emerald-950">Contact Us</Link>
          <Link href="/help" className="btn border border-white/25 bg-white/10 px-7 py-3.5 font-bold text-white">Help & Support</Link>
        </div>
      </section>
    </div>
  </div>;
}
export default function Animals() {
  return <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-14"><LoadingGrid/></div>}><AnimalsInner/></Suspense>;
}
