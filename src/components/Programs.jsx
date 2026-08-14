import { coachingPlans } from "../data/services";
import { Container } from "./Container";
import { PlanCard } from "./PlanCard";
import { SectionHeading } from "./SectionHeading";

export function Programs({ onSelectPlan }) {
  return (
    <section id="programs" className="relative py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-[52rem] -translate-x-1/2 rounded-full bg-pink-400/[0.035] blur-[140px]" />
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Coaching options"
            title="Three clear options. Choose what fits your goal."
            description="Simple one-time services with exactly what is included in each option."
          />
          <div className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-[9px] font-black uppercase tracking-[0.18em] text-zinc-600" data-reveal>
            All prices shown in USD
          </div>
        </div>

        <div className="mt-12 flex items-center gap-4" data-reveal>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-white">Workout services</p>
          <span className="h-px flex-1 bg-white/[0.07]" />
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-700">One-time options</p>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {coachingPlans.map((plan, index) => (
            <PlanCard key={plan.name} plan={plan} index={index} onSelect={onSelectPlan} />
          ))}
        </div>
      </Container>
    </section>
  );
}
