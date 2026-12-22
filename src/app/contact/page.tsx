import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm, PageShell } from "@/components/pages";

const cards = [
  { icon: <Mail size={22} />, t: "Email Us", v: "ahsanramin25@gmail.com", s: "Replies within a day", href: "mailto:ahsanramin25@gmail.com" },
  { icon: <Phone size={22} />, t: "Call / WhatsApp", v: "+880 1791-709212", s: "Fastest for booking help", href: "https://wa.me/8801791709212" },
  { icon: <MapPin size={22} />, t: "Location", v: "Netrokona, Bangladesh", s: "Serving 11 districts", href: undefined },
  { icon: <Clock3 size={22} />, t: "Support Hours", v: "Every day, 9 AM – 9 PM", s: "Eid-ul-Adha 2027 season", href: undefined },
];

export default function Page() {
  return (
    <PageShell eyebrow="Contact Us" title="Get in Touch"
      subtitle="Booking questions, seller enquiries or feedback — reach the QurbaniHat team directly.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {cards.map((c) => {
            const inner = (<>
              <span className="qh-icon !h-12 !w-12">{c.icon}</span>
              <p className="mt-4 text-xs font-extrabold uppercase tracking-[.14em] text-white/55">{c.t}</p>
              <p className="mt-1 break-words text-lg font-black leading-snug">{c.v}</p>
              <p className="mt-1 text-sm text-white/65">{c.s}</p>
            </>);
            return c.href ? (
              <a key={c.t} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="qh-card block p-6">{inner}</a>
            ) : (<div key={c.t} className="qh-card p-6">{inner}</div>);
          })}
          <div className="hero-dark relative overflow-hidden rounded-[1.75rem] border border-emerald-300/20 shadow-[0_30px_70px_rgba(0,0,0,.4)] sm:col-span-2 lg:col-span-1 xl:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.ibb.co.com/TxfFh3Sh/cow2.jpg" alt="Healthy Qurbani cow" className="absolute inset-0 h-full min-h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04120b]/95 via-[#04120b]/40 to-transparent" />
            <div className="relative flex min-h-56 flex-col justify-end p-6 text-white">
              <p className="flex items-center gap-2 font-black"><MessageCircle size={18} className="text-amber-300" /> Prefer WhatsApp?</p>
              <p className="mt-1.5 max-w-sm text-sm leading-6 text-white/80">Message us your district and budget — we will shortlist healthy animals for your family.</p>
              <a href="https://wa.me/8801791709212" target="_blank" rel="noreferrer" className="btn mt-4 w-fit bg-gradient-to-r from-emerald-400 to-amber-400 font-black text-emerald-950 shadow-xl">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </PageShell>
  );
}
