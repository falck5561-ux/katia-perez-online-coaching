import { siteConfig } from "../data/site";
import { Container } from "./Container";
import { Icon } from "./Icons";

export function ContactCTA({ onStartCoaching }) {
  return (
    <section id="contact" className="pb-24 sm:pb-28 lg:pb-32">
      <Container>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-pink-200/15 bg-[#0d0d10] px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16" data-reveal>
          <div className="hero-grid pointer-events-none absolute inset-0 -z-20 opacity-20" />
          <div className="pointer-events-none absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-pink-300/[0.08] blur-[100px]" />
          <img src={siteConfig.brandMark} alt="" className="pointer-events-none absolute -bottom-24 -right-12 -z-10 w-80 opacity-[0.07] sm:w-96" />

          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-pink-200">Ready to start?</p>
              <h2 className="mt-5 max-w-4xl text-balance text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
                Choose your service. We’ll handle the message.
              </h2>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg">
                Pick one of the available services, optionally choose your goal, and PIONER prepares the Instagram message for you.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <button
                type="button"
                onClick={onStartCoaching}
                className="group inline-flex min-w-52 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-100 via-rose-100 to-zinc-100 px-7 py-3.5 text-sm font-black text-zinc-950 transition hover:-translate-y-0.5"
              >
                <Icon name="spark" className="size-4" />
                Build my message
              </button>
              <a
                href="#programs"
                className="inline-flex min-w-52 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-7 py-3.5 text-sm font-bold text-white transition hover:border-pink-200/20 hover:bg-pink-200/[0.05]"
              >
                View services
                <Icon name="arrow" className="size-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-5 text-[9px] font-bold uppercase tracking-[0.17em] text-zinc-700">
            <span>PIONER • Online Personal Training</span>
            <span className="text-pink-200/60">•</span>
            <span>{siteConfig.instagramHandle}</span>
            <span className="text-pink-200/60">•</span>
            <span>United States</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
