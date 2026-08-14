import { useEffect, useState } from "react";
import { siteConfig } from "../data/site";
import { Container } from "./Container";
import { Icon } from "./Icons";

const links = [
  { label: "Programs", href: "#programs", kicker: "Find your fit" },
  { label: "Why Pioner", href: "#benefits", kicker: "The method" },
  { label: "How it works", href: "#process", kicker: "3 simple steps" },
  { label: "FAQ", href: "#faq", kicker: "Quick answers" }
];

export function Header({ theme, onToggleTheme, onStartCoaching }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const start = () => {
    setOpen(false);
    onStartCoaching();
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#08080a]/88 backdrop-blur-2xl">
        <div className="border-b border-white/[0.05] bg-white/[0.018]">
          <Container className="flex h-8 items-center justify-center text-center text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-500 sm:text-[10px]">
            {siteConfig.locationLabel}
            <span className="mx-2 text-pink-300">•</span>
            Pricing in {siteConfig.currencyLabel}
          </Container>
        </div>

        <Container className="flex h-18 items-center justify-between">
          <a href="#top" className="group flex min-w-0 items-center gap-3" aria-label="Pioner home">
            <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-pink-200/20 bg-zinc-900 shadow-[0_0_28px_rgba(244,114,182,0.13)] transition duration-300 group-hover:scale-105 group-hover:border-pink-200/40">
              <img src={siteConfig.profileImage} alt="Katia Pérez" className="h-full w-full object-cover" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-sm font-black tracking-[0.03em] text-white">
                PIONER
                <span className="hidden rounded-full border border-pink-200/15 bg-pink-200/[0.05] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-pink-200 sm:inline-flex">
                  By Katia
                </span>
              </span>
              <span className="block truncate text-[9px] uppercase tracking-[0.18em] text-zinc-600 sm:text-[10px]">
                Training • Nutrition • Consistency
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-zinc-500 transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={onToggleTheme}
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.025] text-zinc-400 transition hover:border-pink-200/25 hover:bg-pink-200/[0.06] hover:text-pink-100"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} className="size-4" />
            </button>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.025] text-zinc-400 transition hover:border-pink-200/25 hover:bg-pink-200/[0.06] hover:text-pink-100"
              aria-label={`Open ${siteConfig.instagramHandle} on Instagram`}
            >
              <Icon name="instagram" className="size-4" />
            </a>
            <button
              type="button"
              onClick={onStartCoaching}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-100 via-rose-100 to-zinc-100 px-5 py-2.5 text-sm font-black text-zinc-950 transition hover:-translate-y-0.5 hover:shadow-[0_12px_38px_rgba(244,114,182,0.16)]"
            >
              Start coaching
              <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.025] text-zinc-400 transition active:scale-95"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.025] text-white transition active:scale-95"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Open navigation"
          >
            <span className="sr-only">Menu</span>
            <span className="grid gap-1.5">
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="ml-auto h-0.5 w-3.5 rounded-full bg-pink-200" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
            </span>
            </button>
          </div>
        </Container>
      </header>

      <div className={`fixed inset-0 z-[70] md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          id="mobile-navigation"
          className={`mobile-drawer absolute right-0 top-0 flex h-dvh w-[88%] max-w-[23rem] flex-col overflow-hidden border-l border-white/10 bg-[#0b0b0e] shadow-[-30px_0_90px_rgba(0,0,0,0.55)] transition-transform duration-500 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="pointer-events-none absolute -right-20 top-12 size-64 rounded-full bg-pink-300/[0.09] blur-[85px]" />
          <img src={siteConfig.brandMark} alt="" className="pointer-events-none absolute -bottom-10 -right-16 w-72 rotate-[-8deg] opacity-[0.035]" />

          <div className="relative flex items-center justify-between border-b border-white/[0.07] p-5">
            <div className="flex items-center gap-3">
              <img src={siteConfig.profileImage} alt="Katia" className="size-11 rounded-full object-cover ring-1 ring-pink-200/20" />
              <div>
                <p className="text-xs font-black tracking-[0.08em] text-white">PIONER</p>
                <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.17em] text-zinc-600">Online coaching • U.S.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.025] text-zinc-500"
              aria-label="Close navigation"
            >
              <Icon name="x" className="size-4" strokeWidth={2.1} />
            </button>
          </div>

          <nav className="relative flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile navigation">
            <p className="mb-3 text-[9px] font-black uppercase tracking-[0.23em] text-zinc-700">Navigate</p>
            <div className="space-y-1.5">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-2xl border border-transparent px-3.5 py-3.5 transition hover:border-white/[0.07] hover:bg-white/[0.025]"
                >
                  <span>
                    <span className="block text-base font-black tracking-[-0.02em] text-white">{link.label}</span>
                    <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.15em] text-zinc-700">{link.kicker}</span>
                  </span>
                  <span className="text-[10px] font-black text-zinc-700 transition group-hover:text-pink-200">0{index + 1}</span>
                </a>
              ))}
            </div>

            <div className="mt-7 rounded-[1.4rem] border border-pink-200/15 bg-gradient-to-br from-pink-200/[0.065] to-transparent p-4">
              <div className="flex items-center gap-3">
                <img src={siteConfig.brandMark} alt="" className="size-11 rounded-xl object-cover" />
                <div>
                  <p className="text-xs font-black text-white">Ready to start?</p>
                  <p className="mt-1 text-[10px] leading-4 text-zinc-600">Choose a plan and we’ll prepare your message automatically.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={start}
                className="mt-4 flex w-full items-center justify-between rounded-full bg-gradient-to-r from-pink-100 via-rose-100 to-zinc-100 px-4 py-3 text-xs font-black text-zinc-950"
              >
                Build my message
                <Icon name="arrow" className="size-4" />
              </button>
            </div>
          </nav>

          <div className="relative border-t border-white/[0.07] p-5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="mb-4 flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-3 text-xs font-bold text-zinc-500 transition hover:text-white"
            >
              <span className="flex items-center gap-2">
                <Icon name={theme === "dark" ? "sun" : "moon"} className="size-4 text-pink-200" />
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.14em] text-zinc-700">Theme</span>
            </button>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between text-xs font-bold text-zinc-500 transition hover:text-white"
            >
              <span className="flex items-center gap-2"><Icon name="instagram" className="size-4 text-pink-200" /> {siteConfig.instagramHandle}</span>
              <Icon name="arrow" className="size-4" />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
