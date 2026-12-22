"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, BadgeCheck, Calendar, CheckCircle2, ChevronRight, Heart, Leaf, Lock, Mail, MapPin, Phone, Scale, Share2, ShieldCheck, Sparkles, Tag, Truck, User, Wallet } from "lucide-react";
import { toast } from "sonner";
import { AnimalCard } from "@/components/ui";
import { useSession } from "@/lib/auth-client";
import { fetchAnimals, localAnimals, taka, type Animal } from "@/lib/animals";

export function AnimalDetails({ id }: { id: number }) {
  const { data: session, isPending } = useSession();
  const [animal, setAnimal] = useState<Animal | undefined>(localAnimals.find(a => a.id === id));
  const [all, setAll] = useState<Animal[]>(localAnimals);
  const [fav, setFav] = useState(false);
  useEffect(() => { fetchAnimals().then(list => { setAll(list); setAnimal(list.find(a => a.id === id)); }); }, [id]);

  if (!animal) return <div className="qh-band"><div className="mx-auto max-w-3xl px-4 py-28 text-center">
    <span className="qh-icon mx-auto"><Tag size={26}/></span>
    <h1 className="mt-6 text-4xl font-black">Animal not found</h1>
    <p className="mt-3 text-white/65">This listing may have been sold or removed. Browse the marketplace for similar animals.</p>
    <Link className="btn mt-8 bg-gradient-to-r from-emerald-400 to-amber-400 px-7 py-3 font-black text-emerald-950" href="/animals">All Animals</Link>
  </div></div>;

  const kg = parseFloat(animal.weight);
  const perKg = kg > 0 ? Math.round(animal.price / kg) : null;
  const related = all.filter(a => a.id !== animal.id && (a.type === animal.type || a.category === animal.category)).slice(0, 4);
  const specs: any[] = [[Tag, "Type", animal.type], [Sparkles, "Breed", animal.breed], [Scale, "Weight", animal.weight], [Calendar, "Age", animal.age], [MapPin, "Location", animal.location], [BadgeCheck, "Category", animal.category]];
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); toast.success("Link copied! Share this animal with your family."); }
    catch { toast.error("Could not copy the link."); }
  };

  return <div className="qh-band">
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-10">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-white/55" aria-label="Breadcrumb">
        <Link href="/" className="transition hover:text-amber-300">Home</Link><ChevronRight size={15}/>
        <Link href="/animals" className="transition hover:text-amber-300">All Animals</Link><ChevronRight size={15}/>
        <span className="gold">{animal.name}</span>
        <Link href="/animals" className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-bold text-white/75 transition hover:border-amber-300/60 hover:text-amber-300"><ArrowLeft size={16}/> Back to marketplace</Link>
      </nav>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
        {/* Gallery + info */}
        <div className="animate__animated animate__fadeInLeft">
          <div className="hero-dark group relative overflow-hidden rounded-[2.5rem] border border-amber-300/25 shadow-[0_35px_80px_rgba(0,0,0,.4)]">
            <img src={animal.image} alt={animal.name} className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[540px]"/>
            <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20"/>
            <span className="absolute left-5 top-5 rounded-full bg-black/60 px-4 py-1.5 text-sm font-bold text-white backdrop-blur">{animal.category}</span>
            <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-3.5 py-1.5 text-sm font-black text-white"><ShieldCheck size={15}/> Health Verified</span>
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3">
              <div className="text-white">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-white/80"><MapPin size={15} className="text-amber-300"/> {animal.location}, Bangladesh</p>
                <p className="mt-1 text-2xl font-black">{animal.breed} · {animal.weight} · {animal.age}</p>
              </div>
              <span className="rounded-full bg-amber-400 px-5 py-2.5 text-xl font-black text-emerald-950 shadow-xl">{taka(animal.price)}</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {specs.map(([Icon, label, v]) =>
              <div key={label} className="qh-card p-4 text-center">
                <span className="qh-icon mx-auto !h-11 !w-11"><Icon size={20}/></span>
                <p className="mt-3 text-[11px] font-black uppercase tracking-[.18em] text-white/50">{label}</p>
                <p className="mt-1 font-black">{v}</p>
              </div>)}
          </div>

          <section className="qh-card mt-6 p-6 sm:p-8">
            <span className="qh-eyebrow"><Leaf size={13}/> About this animal</span>
            <h2 className="mt-4 text-3xl font-black">Raised with care, <span className="qh-grad">ready for Qurbani</span></h2>
            <p className="mt-4 text-lg leading-8 text-white/75">{animal.description} Raised with natural feed and regular care. Suitable for Qurbani, with seller confirmation after booking.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Natural feed, no harmful fattening", "Regular health check by seller", "Clean, well-kept farm environment", "Honest weight and age information"].map(t =>
                <li key={t} className="flex items-start gap-2.5 font-semibold text-white/80"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-400"/>{t}</li>)}
            </ul>
            <div className="mt-7 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
              {[[ShieldCheck, "Verified listing"], [Wallet, "Transparent price"], [Truck, "Delivery support"]].map(([Icon, t]: any) =>
                <p key={t} className="flex items-center gap-2 text-sm font-bold text-white/70"><Icon size={18} className="text-amber-300"/>{t}</p>)}
            </div>
          </section>
        </div>

        {/* Booking panel */}
        <div className="animate__animated animate__fadeInRight lg:sticky lg:top-32">
          <p className="gold font-black uppercase tracking-[.18em]">{animal.category} · {animal.breed}</p>
          <h1 className="mt-2 text-5xl font-black leading-[1.02] tracking-tight">{animal.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold text-white/65">
            <span className="flex items-center gap-1.5"><MapPin size={16} className="text-amber-300"/>{animal.location}</span>
            <span className="flex items-center gap-1.5"><Scale size={16} className="text-amber-300"/>{animal.weight}</span>
            <span className="flex items-center gap-1.5"><Calendar size={16} className="text-amber-300"/>{animal.age}</span>
          </p>
          <div className="mt-5 flex items-end gap-3">
            <p className="text-5xl font-black text-amber-300">{taka(animal.price)}</p>
            {perKg && <p className="pb-1.5 font-bold text-white/55">≈ {taka(perKg)} / kg</p>}
          </div>
          <div className="mt-5 flex gap-2.5">
            <button onClick={() => { setFav(!fav); toast.success(fav ? "Removed from favourites" : "Saved to favourites"); }} className={`btn flex-1 border py-3 font-bold ${fav ? "border-red-300/60 bg-red-400/15 text-red-300" : "border-white/15 bg-white/5"}`}><Heart size={18} fill={fav ? "currentColor" : "none"}/> {fav ? "Saved" : "Save"}</button>
            <button onClick={share} className="btn flex-1 border border-white/15 bg-white/5 py-3 font-bold"><Share2 size={18}/> Share</button>
          </div>

          <section className="qh-card mt-6 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-black">Book This Animal</h2>
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-black text-emerald-400"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/> Available</span>
            </div>
            <ol className="mt-5 grid grid-cols-3 gap-2 text-center">
              {[["1", "Send request"], ["2", "Seller confirms"], ["3", "Delivery / pickup"]].map(([n, t]) =>
                <li key={n} className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3">
                  <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 text-sm font-black text-emerald-950">{n}</span>
                  <p className="mt-2 text-xs font-bold text-white/70">{t}</p>
                </li>)}
            </ol>

            {isPending ? <p className="mt-6 animate-pulse font-semibold text-white/60">Checking login…</p>
            : !session?.user ? <div className="mt-6 rounded-3xl border border-amber-300/30 bg-amber-400/10 p-5 text-center">
                <Lock className="mx-auto text-amber-300" size={26}/>
                <p className="mt-3 font-bold">Login is required to book this animal.</p>
                <p className="mt-1 text-sm text-white/65">It takes less than a minute — email or Google.</p>
                <Link href={`/login?next=/animals/${animal.id}`} className="btn mt-5 w-full bg-gradient-to-r from-emerald-400 to-amber-400 py-3.5 font-black text-emerald-950">Login to Book</Link>
                <Link href="/register" className="btn mt-2.5 w-full border border-white/15 bg-white/5 py-3 font-bold">Create free account</Link>
              </div>
            : <form className="mt-6 space-y-3.5" onSubmit={e => { e.preventDefault(); (e.target as HTMLFormElement).reset(); toast.success(`Booking request submitted for ${animal.name}! Seller will contact you soon.`); }}>
                <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-white/70"><User size={15} className="text-amber-300"/> Your name</span>
                  <input required className="input rounded-2xl" name="name" placeholder="Your name" defaultValue={session.user.name}/></label>
                <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-white/70"><Mail size={15} className="text-amber-300"/> Email</span>
                  <input required type="email" className="input rounded-2xl" name="email" placeholder="Email" defaultValue={session.user.email}/></label>
                <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-white/70"><Phone size={15} className="text-amber-300"/> Phone number</span>
                  <input required className="input rounded-2xl" name="phone" placeholder="01XXXXXXXXX"/></label>
                <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-white/70"><MapPin size={15} className="text-amber-300"/> Delivery address</span>
                  <textarea required className="input rounded-2xl" name="address" placeholder="Village / area, district" rows={3}/></label>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-bold">
                  <span className="text-white/65">Total price</span><span className="text-xl font-black text-amber-300">{taka(animal.price)}</span>
                </div>
                <button className="btn w-full bg-gradient-to-r from-emerald-400 to-amber-400 py-4 text-lg font-black text-emerald-950 shadow-[0_14px_35px_rgba(233,196,106,.35)]">Confirm Booking</button>
                <p className="flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-white/50"><ShieldCheck size={14}/> No advance payment — seller confirms first.</p>
              </form>}
          </section>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && <section className="mt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="qh-eyebrow"><Sparkles size={13}/> Keep exploring</span>
            <h2 className="mt-4 text-4xl font-black">You may also <span className="qh-grad">like</span></h2>
          </div>
          <Link href="/animals" className="btn border border-white/15 bg-white/5 font-bold">View all animals</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related.map(a => <AnimalCard key={a.id} animal={a}/>)}</div>
      </section>}
    </div>
  </div>;
}
