"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Image as ImageIcon, Loader2, PencilLine, Save, Sparkles, User } from "lucide-react";
import { updateUser, useSession } from "@/lib/auth-client";

const fieldCls = "input !rounded-2xl !py-3.5 !pl-11 font-medium shadow-inner transition focus:!border-amber-400 focus:ring-4 focus:ring-emerald-400/15";

export default function Page() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [name, setName] = useState(""); const [image, setImage] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!isPending && !session?.user) router.push("/login?next=/my-profile/update");
    if (session?.user) { setName(session.user.name || ""); setImage(session.user.image || ""); }
  }, [isPending, session, router]);
  if (isPending || !session?.user) return (
    <div className="grid place-items-center px-4 py-32 text-center">
      <Loader2 size={40} className="animate-spin text-emerald-400" />
      <p className="mt-4 animate-pulse font-bold text-white/65">Loading…</p>
    </div>
  );
  return (
    <div className="qh-band relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-amber-500/20 blur-[110px]" />
      <div className="relative mx-auto max-w-xl px-4 py-12 sm:py-16">
        <Link href="/my-profile" className="mb-6 inline-flex items-center gap-1.5 font-extrabold text-white/65 transition hover:gap-2.5 hover:text-amber-400">
          <ArrowLeft size={17} /> Back to My Profile
        </Link>
        <section className="animate__animated animate__fadeInUp relative">
          <div aria-hidden className="absolute -inset-[1px] rounded-[2.55rem] bg-gradient-to-br from-emerald-400/60 via-transparent to-amber-400/60" />
          <div className="glass relative overflow-hidden rounded-[2.5rem] p-6 shadow-[0_40px_90px_rgba(0,0,0,.35)] sm:p-9">
            <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="qh-eyebrow"><Sparkles size={13} /> My Profile</span>
                <h1 className="mt-3 text-4xl font-black leading-none">Update <span className="qh-grad">Information</span></h1>
                <p className="mt-2.5 text-white/65">Change your display name and profile photo.</p>
              </div>
              <span className="qh-icon hidden shrink-0 sm:grid"><PencilLine size={24} /></span>
            </div>

            {/* Live preview */}
            <div className="mt-7 flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="relative shrink-0">
                <div aria-hidden className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 opacity-60 blur-md" />
                {image
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={image} alt="Profile preview" className="relative h-20 w-20 rounded-full object-cover ring-2 ring-amber-300" />
                  : <div className="relative grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-amber-400 text-4xl font-black text-emerald-950 ring-2 ring-amber-300">{name?.[0] || "?"}</div>}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xl font-black">{name || "Your name"}</p>
                <p className="truncate text-sm font-semibold text-white/60">{session.user.email}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-emerald-400">Live preview</p>
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={async (e) => {
              e.preventDefault(); setBusy(true);
              const r = await updateUser({ name, image: image || undefined });
              setBusy(false);
              if (r.error) { toast.error(r.error.message || "Update failed"); return; }
              toast.success("Profile updated!"); router.push("/my-profile"); router.refresh();
            }}>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-bold tracking-wide">Full name</span>
                <span className="group relative block">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500 transition group-focus-within:text-amber-500"><User size={18} /></span>
                  <input required className={fieldCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" />
                </span>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-bold tracking-wide">Photo URL</span>
                <span className="group relative block">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500 transition group-focus-within:text-amber-500"><ImageIcon size={18} /></span>
                  <input type="url" className={fieldCls} value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://example.com/photo.jpg" />
                </span>
              </label>
              <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-400 px-5 py-4 font-black text-emerald-950 shadow-[0_18px_40px_rgba(16,185,129,.35)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(245,158,11,.4)] disabled:cursor-not-allowed disabled:opacity-60">
                {busy ? <><Loader2 size={20} className="animate-spin" /> Saving…</> : <><Save size={19} /> Update Information</>}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
