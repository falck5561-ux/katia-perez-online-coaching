import { siteConfig } from "../data/site";
import { Container } from "./Container";
import { Icon } from "./Icons";

const highlights = [
  ["Personalized", "Built around your goal"],
  ["4–6 days", "Flexible training options"],
  ["3 options", "Simple one-time services"]
];

export function Hero({ onStartCoaching }) {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-34 sm:pb-20 sm:pt-38 lg:pb-24 lg:pt-42">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-20 opacity-35" />
      <div className="pointer-events-none absolute left-[8%] top-24 -z-10 size-[28rem] rounded-full bg-pink-400/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute right-[3%] top-16 -z-10 size-[32rem] rounded-full bg-rose-300/[0.05] blur-[150px]" />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16 xl:gap-20">
          <div data-reveal>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-pink-200/15 bg-pink-200/[0.045] px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-pink-100 sm:text-[11px]">
              <span className="size-1.5 rounded-full bg-pink-200 shadow-[0_0_14px_rgba(251,207,232,0.9)]" />
              Online personal training • U.S.
            </div>

            <h1 className="max-w-4xl text-balance text-[3.35rem] font-black leading-[0.93] tracking-[-0.06em] text-white sm:text-6xl lg:text-[4.9rem] xl:text-[5.55rem]">
              Build with
              <span className="brand-metal-text mt-1 block">purpose.</span>
              Stay consistent.
            </h1>

            <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              Personalized training and nutrition guidance by Katia Pérez, with simple options built around your goal and the support you actually need.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#programs"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-100 via-rose-100 to-zinc-100 px-6 py-3.5 text-sm font-black text-zinc-950 transition hover:-translate-y-0.5 hover:shadow-[0_18px_55px_rgba(244,114,182,0.13)]"
              >
                Explore programs
                <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.2} />
              </a>
              <button
                type="button"
                onClick={onStartCoaching}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-6 py-3.5 text-sm font-bold text-white transition hover:border-pink-200/20 hover:bg-pink-200/[0.05]"
              >
                <Icon name="spark" className="size-4 text-pink-200" />
                Build my message
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[10px] font-bold text-zinc-600">
              <Icon name="copy" className="size-3.5 text-pink-200/70" />
              Choose a plan → message is prepared → Instagram opens.
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-6">
              {highlights.map(([value, label]) => (
                <div key={value} className="flex items-center gap-3 sm:block">
                  <div className="text-base font-black text-white sm:text-lg">{value}</div>
                  <div className="text-xs text-zinc-600 sm:mt-1 sm:text-[10px] sm:uppercase sm:tracking-[0.13em]">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[39rem] lg:ml-auto" data-reveal>
            <div className="absolute -inset-8 -z-10 rounded-[3.4rem] bg-gradient-to-br from-pink-300/[0.13] via-transparent to-white/[0.035] blur-3xl" />
            <div className="brand-stage relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#0d0d10]/95 p-4 shadow-[0_35px_100px_rgba(0,0,0,0.45)] sm:p-5 lg:p-6">
              <div className="pointer-events-none absolute -right-28 -top-28 size-72 rounded-full bg-pink-300/[0.07] blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-white/[0.035] blur-[90px]" />

              <div className="relative rounded-[1.7rem] border border-white/[0.07] bg-black/35 px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.26em] text-pink-200">Official brand</p>
                    <p className="mt-1 text-xs font-semibold text-zinc-500">Online personal training</p>
                  </div>
                  <img src={siteConfig.brandMark} alt="" className="size-12 rounded-2xl object-cover opacity-90 sm:size-14" />
                </div>

                <div className="mx-auto flex min-h-[22rem] max-w-[31rem] items-center justify-center py-5 sm:min-h-[27rem] lg:min-h-[29rem]">
                  <img
                    src={siteConfig.brandLogo}
                    alt="Pioner Online Personal Training by Katia Pérez"
                    className="w-full max-w-[30rem] object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.5)]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-4 text-center">
                  {[["Build", "Training"], ["Fuel", "Nutrition"], ["Repeat", "Consistency"]].map(([title, label]) => (
                    <div key={title} className="rounded-xl bg-white/[0.025] px-2 py-3">
                      <p className="text-xs font-black text-white sm:text-sm">{title}</p>
                      <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.15em] text-zinc-600 sm:text-[9px]">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-4" data-reveal>
          {["Custom workouts", "Nutrition guidance", "Form check", "Routine update"].map((item) => (
            <div key={item} className="bg-[#0a0a0d] px-4 py-4 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 sm:py-5 sm:text-[11px]">
              {item}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
