"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { AnimalCard, LoadingGrid } from "@/components/ui";
import { fetchAnimals, type Animal } from "@/lib/animals";
function AnimalsInner(){
  const sp=useSearchParams();
  const [animals,setAnimals]=useState<Animal[]|null>(null);
  const [sort,setSort]=useState("default"); const [type,setType]=useState("All"); const [search,setSearch]=useState(sp.get("search")||"");
  useEffect(()=>{setAnimals(null); const q=new URLSearchParams({sort,type,search}); fetchAnimals("?"+q).then(setAnimals)},[sort,type,search]);
  return <div className="mx-auto max-w-7xl px-4 py-14">
    <p className="gold font-semibold">Marketplace</p><h1 className="text-5xl font-black">All Animals</h1>
    <div className="glass mt-8 flex flex-col gap-3 rounded-3xl p-4 md:flex-row">
      <label className="relative flex-1"><Search className="absolute left-3 top-3.5 text-white/40" size={18}/><input className="input pl-10" placeholder="Search name, breed, location…" value={search} onChange={e=>setSearch(e.target.value)}/></label>
      <select className="input md:w-48 [&>option]:text-black" value={type} onChange={e=>setType(e.target.value)}>{["All","Cow","Goat","Sheep","Buffalo"].map(t=><option key={t}>{t}</option>)}</select>
      <select className="input md:w-56 [&>option]:text-black" value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="default">Sort: Featured</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option>
      </select>
    </div>
    <p className="my-6 text-white/60">{animals?`${animals.length} animal(s) found`:"Loading…"}</p>
    {animals ? animals.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{animals.map(a=><AnimalCard key={a.id} animal={a}/>)}</div>
      : <div className="glass rounded-3xl p-16 text-center">No animals match your search.</div> : <LoadingGrid/>}
  </div>;
}
export default function Animals(){return <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-14"><LoadingGrid/></div>}><AnimalsInner/></Suspense>}
