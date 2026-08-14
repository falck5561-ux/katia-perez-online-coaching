import { Icon } from "./Icons";

export function MobileInstagramCTA({ onStartCoaching }) {
  return (
    <div className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 md:hidden">
      <div className="mobile-action-dock flex items-center gap-2 rounded-[1.35rem] border border-white/10 bg-[#0d0d10]/90 p-1.5 shadow-[0_22px_65px_rgba(0,0,0,0.58)] backdrop-blur-2xl">
        <a
          href="#programs"
          className="grid size-11 shrink-0 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.025] text-zinc-400"
          aria-label="View coaching plans"
        >
          <Icon name="dumbbell" className="size-4" />
        </a>
        <button
          type="button"
          onClick={onStartCoaching}
          className="flex flex-1 items-center justify-between gap-3 rounded-[1rem] bg-gradient-to-r from-pink-100 via-rose-100 to-zinc-100 px-4 py-3 text-sm font-black text-zinc-950"
        >
          <span className="flex items-center gap-2"><Icon name="spark" className="size-4" /> Start coaching</span>
          <Icon name="arrow" className="size-4" />
        </button>
      </div>
    </div>
  );
}
