import { siteConfig } from "../data/site";
import { Container } from "./Container";
import { Icon } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pb-24 pt-8 md:pb-8">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <img src={siteConfig.brandMark} alt="Pioner KP mark" className="size-13 rounded-2xl object-cover opacity-90" />
          <div>
            <p className="text-sm font-black tracking-[0.08em] text-white">PIONER</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-zinc-600">By {siteConfig.coachName}</p>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-zinc-500 transition hover:text-pink-100"
            >
              <Icon name="instagram" className="size-4" />
              {siteConfig.instagramHandle}
            </a>
          </div>
        </div>
        <div className="max-w-xl text-left sm:text-right">
          <p className="text-xs leading-5 text-zinc-600">© {new Date().getFullYear()} PIONER. Online Personal Training.</p>
          <p className="mt-2 text-[10px] leading-5 text-zinc-700">Nutrition information is for general educational purposes and does not replace medical advice or medical nutrition therapy.</p>
        </div>
      </Container>
    </footer>
  );
}
