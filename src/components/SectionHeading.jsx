export function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const centered = align === "center";

  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`} data-reveal>
      <div className={`mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-gradient-to-r from-pink-300 to-transparent" />
        <p className="text-[10px] font-black uppercase tracking-[0.28em] text-pink-200 sm:text-[11px]">{eyebrow}</p>
      </div>
      <h2 className="text-balance text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-pretty text-base leading-7 text-zinc-500 sm:text-lg">{description}</p>}
    </div>
  );
}
