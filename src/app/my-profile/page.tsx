"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "@/lib/auth-client";
export default function Page(){
  const {data:session,isPending}=useSession(); const router=useRouter();
  useEffect(()=>{if(!isPending && !session?.user) router.push("/login?next=/my-profile")},[isPending,session,router]);
  if(isPending||!session?.user) return <p className="py-24 text-center animate-pulse">Loading profile…</p>;
  const u=session.user;
  return <div className="mx-auto max-w-3xl px-4 py-16"><div className="glass animate__animated animate__fadeInUp rounded-[2rem] p-10 text-center">
    {u.image ? <img src={u.image} alt={u.name} className="mx-auto h-32 w-32 rounded-full object-cover ring-4 ring-amber-400"/> : <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-emerald-500 text-5xl font-black">{u.name?.[0]}</div>}
    <h1 className="mt-6 text-4xl font-black">{u.name}</h1><p className="mt-2 text-white/65">{u.email}</p>
    <Link href="/my-profile/update" className="btn mt-7 bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950">Update Information</Link>
  </div></div>;
}
