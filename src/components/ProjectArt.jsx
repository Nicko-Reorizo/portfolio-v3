function VoltArt() {
  return (
    <div className="project-art volt-art">
      <div className="absolute left-5 top-5 text-[9px] font-bold tracking-[0.3em] text-ink/60">VOLTINCONS®</div>
      <div className="volt-copy">STAY<br />POWERED</div>
      <div className="volt-orb" />
      <div className="absolute bottom-5 left-5 right-5 flex justify-between border-t border-ink/20 pt-3 text-[9px] font-semibold uppercase tracking-wider text-ink/60"><span>2025 drop</span><span>↗</span></div>
    </div>
  )
}

function WombagsArt() {
  return (
    <div className="project-art wombags-art">
      <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] font-bold text-white"><span className="h-3 w-3 rounded-sm bg-orange-400" />WOMBAGS</div>
      <div className="absolute left-5 top-16 max-w-[11rem] text-[1.8rem] font-semibold leading-[0.9] tracking-[-0.07em] text-white">WASTE, SORTED.</div>
      <div className="bag bag-one" /><div className="bag bag-two" /><div className="bag bag-three" />
      <div className="absolute bottom-5 left-5 rounded-full bg-orange-400 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-ink">Book a collection</div>
    </div>
  )
}

function LoanArt() {
  return (
    <div className="project-art loan-art">
      <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] font-bold text-slate-800"><span className="grid h-5 w-5 place-items-center rounded-md bg-blue-700 text-[9px] text-white">L</span>loanflow</div>
      <div className="loan-window">
        <div className="mb-4 flex items-center justify-between"><span className="text-[8px] font-semibold text-slate-400">OVERVIEW</span><span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[7px] font-bold text-emerald-700">+12.5%</span></div>
        <div className="mb-4 text-2xl font-bold tracking-tight text-slate-800">₱48,600</div>
        <div className="flex h-11 items-end gap-1.5">{[35, 62, 49, 80, 55, 92, 70].map((height, index) => <span key={index} className="flex-1 rounded-t-sm bg-blue-600" style={{ height: `${height}%`, opacity: index === 5 ? 1 : 0.35 }} />)}</div>
      </div>
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-lg border border-slate-200 bg-white/80 px-3 py-2 shadow-sm"><span className="text-[8px] font-medium text-slate-500">Pending approval</span><span className="h-2 w-2 rounded-full bg-amber-400" /></div>
    </div>
  )
}

export default function ProjectArt({ visual }) {
  if (visual === 'volt') return <VoltArt />
  if (visual === 'wombags') return <WombagsArt />
  return <LoanArt />
}
