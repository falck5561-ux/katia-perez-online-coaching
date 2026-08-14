import { Icon } from "./Icons";

export function PlanCard({ plan, index, onSelect }) {
  return (
    <article
      className="plan-card group relative flex min-h-[29rem] h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0c0c0f] p-6 transition duration-300 hover:-translate-y-1 hover:border-pink-200/20 hover:bg-white/[0.025] sm:p-7"
      data-reveal
      style={{ transitionDelay: `${Math.min(index * 45, 180)}ms` }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-70" />
      <div className="pointer-events-none absolute -right-16 -top-16 size-36 rounded-full bg-pink-300/[0.035] blur-3xl transition group-hover:bg-pink-300/[0.065]" />

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl border border-pink-200/15 bg-pink-200/[0.055] text-pink-100">
            <Icon name={plan.icon} className="size-5" />
          </span>
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.23em] text-zinc-600">{plan.eyebrow}</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-700">One-time plan</p>
          </div>
        </div>
      </div>

      <h3 className="mt-7 text-2xl font-black tracking-[-0.035em] text-white">{plan.name}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-500">{plan.description}</p>

      <div className="mt-7 flex items-end gap-2 border-b border-white/[0.08] pb-6">
        <span className="brand-metal-text text-4xl font-black tracking-[-0.055em]">{plan.price}</span>
        <span className="pb-1 text-[9px] font-black uppercase tracking-[0.16em] text-zinc-600">one-time</span>
      </div>

      <ul className="mt-6 flex-1 space-y-3.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-5 text-zinc-300">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-pink-200/10 bg-pink-200/[0.045] text-pink-100">
              <Icon name="check" className="size-3" strokeWidth={2.4} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onSelect({ ...plan, type: "plan" })}
        className="mt-7 inline-flex items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-black text-white transition hover:border-pink-200/20 hover:bg-pink-200/[0.05]"
        aria-label={`Prepare a message about the ${plan.name}`}
      >
        <span>Choose {plan.name}</span>
        <span className="grid size-7 place-items-center rounded-full border border-white/10 bg-black/10">
          <Icon name="arrow" className="size-3.5" strokeWidth={2.1} />
        </span>
      </button>
      <p className="mt-3 text-center text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-700">Message prepared automatically</p>
    </article>
  );
}
