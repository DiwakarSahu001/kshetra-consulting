"use client";

import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import { useState } from "react";
import { audits } from "./data";

export default function StructuralAuditPage() {
  const [archetype, setArchetype] = useState("All archetypes");
  const [template, setTemplate] = useState("All templates");
  const archetypes = [...new Set(audits.map((item) => item.archetype))].sort();
  const visible = audits.filter((item) =>
    (archetype === "All archetypes" || item.archetype === archetype) &&
    (template === "All templates" || item.templates.includes(template)));
  return <main className="min-h-screen bg-[#f8f8f5] text-[#17251f]">
    <header className="border-b border-[#dedfd8]"><div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
      <Link href="/" className="text-xl font-bold tracking-tight">KSHETRA<span className="text-[#a47b43]">.</span><span className="ml-2 text-[9px] font-medium tracking-[.3em] text-[#777d74]">CONSULTING</span></Link>
      <span className="text-xs uppercase tracking-[.18em] text-[#777d74]">Research / Structural Audit</span>
      <MobileNavigation />
    </div></header>
    <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
      <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#a47b43]">Benchmark review · 2026</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">How mission-led institutions organise their work.</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-[#5b665e]">A structural reading of 24 reference websites, focused on information architecture, credibility, programmes, evidence and visitor actions.</p>
      <div className="mt-9 flex flex-wrap gap-3 text-sm"><span className="rounded-full bg-[#e8ebe4] px-4 py-2">{audits.length} institutions</span><span className="rounded-full bg-[#e8ebe4] px-4 py-2">{audits.filter(x=>x.verification.startsWith("verified")).length} inspected</span><span className="rounded-full bg-[#f3e8d7] px-4 py-2">{audits.filter(x=>!x.verification.startsWith("verified")).length} pending / inaccessible</span></div>
      <div className="mt-10 flex flex-wrap gap-3 border-y border-[#dedfd8] py-5">
        <label className="flex w-full min-w-0 flex-col text-xs uppercase tracking-wider text-[#69736c] sm:w-auto sm:flex-row sm:items-center">Archetype <select value={archetype} onChange={e=>setArchetype(e.target.value)} className="mt-2 w-full min-w-0 max-w-full rounded border border-[#ccd0c8] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#17251f] sm:ml-2 sm:mt-0 sm:w-auto"><option>All archetypes</option>{archetypes.map(x=><option key={x}>{x}</option>)}</select></label>
        <label className="flex w-full min-w-0 flex-col text-xs uppercase tracking-wider text-[#69736c] sm:w-auto sm:flex-row sm:items-center">Template <select value={template} onChange={e=>setTemplate(e.target.value)} className="mt-2 w-full min-w-0 max-w-full rounded border border-[#ccd0c8] bg-white px-3 py-2 text-sm normal-case tracking-normal text-[#17251f] sm:ml-2 sm:mt-0 sm:w-auto"><option>All templates</option>{["T1","T2","T3","T4","T5"].map(x=><option key={x}>{x}</option>)}</select></label>
        <span role="status" aria-live="polite" aria-atomic="true" className="self-center text-sm text-[#69736c]">Showing {visible.length} of 24</span>
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-5 px-6 pb-20 md:grid-cols-2 xl:grid-cols-3">
      {visible.length === 0 && <p className="col-span-full text-sm text-[#4e5b53]">No institutions match the selected filters.</p>}
      {visible.map((item)=> <article key={item.id} className="flex flex-col border border-[#dedfd8] bg-white p-6 md:p-7">
        <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-[.15em] text-[#a47b43]">{String(item.id).padStart(2,"0")} / {item.archetype}</p><h2 className="mt-2 text-2xl font-semibold">{item.name}</h2></div><span className={`shrink-0 rounded-full px-3 py-1 text-[10px] uppercase tracking-wider ${item.verification.startsWith("verified")?"bg-[#e3eee6] text-[#28613b]":"bg-[#f4eadb] text-[#765426]"}`}>{item.verification}</span></div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#777d74]">Inspected section</p><p className="mt-1 text-sm leading-6">{item.section}</p>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#777d74]">Structural pattern</p><p className="mt-1 text-sm leading-6 text-[#4e5b53]">{item.observation}</p>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#777d74]">Kshetra application</p><p className="mt-1 text-sm leading-6 text-[#4e5b53]">{item.adapt}</p>
        <p className="mt-5 border-l-2 border-[#a47b43] pl-3 text-sm leading-6 text-[#4e5b53]">{item.rationale}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#ecece7] pt-5"><div className="flex gap-2">{item.templates.map(t=><span key={t} className="rounded bg-[#f0f1ed] px-2.5 py-1 text-xs font-semibold">{t}</span>)}</div><a href={item.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#815d2d] underline decoration-[#cdb38d] underline-offset-4">Open source ↗</a></div>
        <div className="mt-4 overflow-hidden border border-dashed border-[#c9cdc5] bg-[#f8f8f5]">{item.screenshotEvidence?<figure><img src={`/audit-evidence/${item.screenshotEvidence}`} alt={item.screenshotAlt ?? `User supplied screenshot evidence of ${item.name}`} className="aspect-[16/9] w-full object-cover"/><figcaption className="px-3 py-2 text-center text-xs text-[#727b74]">Manually captured by the user</figcaption></figure>:item.verification==="verified" ? <img src={`/audit-evidence/${String(item.id).padStart(2,"0")}-${item.slug}.png`} alt={`Screenshot evidence of ${item.name}`} className="aspect-[16/9] w-full object-cover" onError={e=>{e.currentTarget.replaceWith(Object.assign(document.createElement("div"),{className:"flex aspect-[16/9] items-center justify-center px-4 text-center text-xs text-[#727b74]",textContent:"Screenshot capture pending — no evidence file available"}));}}/>:<div className="flex aspect-[16/9] items-center justify-center px-4 text-center text-xs text-[#727b74]">Screenshot evidence unavailable for this page</div>}</div>
      </article>)}
    </section>
  </main>;
}
