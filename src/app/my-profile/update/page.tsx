"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { updateUser, useSession } from "@/lib/auth-client";
export default function Page(){
  const {data:session,isPending}=useSession(); const router=useRouter();
  const [name,setName]=useState(""); const [image,setImage]=useState("");
  useEffect(()=>{if(!isPending && !session?.user) router.push("/login?next=/my-profile/update"); if(session?.user){setName(session.user.name||""); setImage(session.user.image||"")}},[isPending,session,router]);
  if(isPending||!session?.user) return <p className="py-24 text-center animate-pulse">Loading…</p>;
  return <div className="mx-auto max-w-md px-4 py-16"><div className="glass rounded-[2rem] p-8">
    <h1 className="text-3xl font-black">Update Information</h1>
    <form className="mt-6 space-y-3" onSubmit={async e=>{e.preventDefault(); const r=await updateUser({name,image:image||undefined}); if(r.error){toast.error(r.error.message||"Update failed");return;} toast.success("Profile updated!"); router.push("/my-profile"); router.refresh();}}>
      <input required className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/>
      <input className="input" value={image} onChange={e=>setImage(e.target.value)} placeholder="Image URL"/>
      {image && <img src={image} alt="Preview" className="h-24 w-24 rounded-full object-cover"/>}
      <button className="btn w-full bg-gradient-to-r from-emerald-400 to-amber-400 text-emerald-950">Update Information</button>
    </form>
  </div></div>;
}
