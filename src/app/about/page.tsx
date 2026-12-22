import { AdminCard, PageShell } from "@/components/pages";
export default function Page(){return <PageShell eyebrow="About Us" title="About QurbaniHat">
<p className="leading-8 text-white/75">QurbaniHat is a premium livestock booking platform for Bangladesh. We help families explore healthy cows, goats, sheep and buffalo with transparent breed, weight, age, location and price — then book online after login.</p>
<div className="mt-8 grid gap-5 md:grid-cols-3">{[["Our Mission","Make Qurbani animal booking honest and easy."],["Our Promise","Verified listings with clear pricing."],["Our Coverage","Animals from districts across Bangladesh."]].map(([t,d])=><div key={t} className="glass rounded-3xl p-6"><h2 className="font-black">{t}</h2><p className="mt-2 text-white/65">{d}</p></div>)}</div>
<AdminCard/></PageShell>}
