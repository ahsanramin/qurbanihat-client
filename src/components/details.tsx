"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Calendar, MapPin, Scale, Tag } from "lucide-react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { fetchAnimals, localAnimals, taka, type Animal } from "@/lib/animals";
export function AnimalDetails({ id }: { id: number }) {
  const { data: session, isPending } = useSession();
  const [animal,setAnimal]=useState<Animal|undefined>(localAnimals.find(a=>a.id===id));
  useEffect(()=>{fetchAnimals().then(list=>setAnimal(list.find(a=>a.id===id)))},[id]);
  if (!animal) return <div className="mx-auto max-w-3xl px-4 py-24 text-center"><h1 className="text-4xl font-black">Animal not found</h1><Link className="btn mt-6 bg-amber-400 text-emerald-950" href="/animals">All Animals</Link></div>;
  return <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-2">
    <div className="animate__animated animate__fadeInLeft">
      <img src={animal.image} alt={animal.name} className="h-[480px] w-full rounded-[2rem] object-cover"/>
      <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[[Tag,animal.type],[Scale,animal.weight],[Calendar,animal.age],[MapPin,animal.location]].map(([Icon,v]:any)=><div key={v} className="glass rounded-2xl p-4 text-center"><Icon className="mx-auto gold"/><p className="mt-2 font-semibold">{v}</p></div>)}
      </div>
    </div>
    <div className="animate__animated animate__fadeInRight">
      <p className="gold font-semibold">{animal.category} · {animal.breed}</p>
      <h1 className="mt-2 text-5xl font-black">{animal.name}</h1>
      <p className="mt-4 text-4xl font-black text-amber-300">{taka(animal.price)}</p>
      <p className="mt-5 leading-8 text-white/75">{animal.description} Raised with natural feed and regular care. Suitable for Qurbani, with seller confirmation after booking.</p>
      <div className="glass mt-8 rounded-3xl p-6">
        <h2 className="text-2xl font-black">Book This Animal</h2>
        {isPending ? <p className="mt-4 animate-pulse">Checking login…</p> : !session?.user ? <>
          <p className="mt-3 text-white/70">Login is required to book this animal.</p>
          <Link href={`/login?next=/animals/${animal.id}`} className="btn mt-5 bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950">Login to Book</Link>
        </> : <form className="mt-5 space-y-3" onSubmit={e=>{e.preventDefault(); (e.target as HTMLFormElement).reset(); toast.success(`Booking request submitted for ${animal.name}! Seller will contact you soon.`);}}>
          <input required className="input" name="name" placeholder="Your name" defaultValue={session.user.name}/>
          <input required type="email" className="input" name="email" placeholder="Email" defaultValue={session.user.email}/>
          <input required className="input" name="phone" placeholder="Phone number"/>
          <textarea required className="input" name="address" placeholder="Delivery address"/>
          <button className="btn w-full bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950">Confirm Booking</button>
        </form>}
      </div>
    </div>
  </div>;
}
