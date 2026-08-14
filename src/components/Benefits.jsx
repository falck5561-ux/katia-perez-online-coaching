import { Container } from "./Container";
import { Icon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

const benefits = [
  {
    icon: "target",
    title: "Built around your goal",
    text: "Your service starts with the outcome you want, then the selected training or nutrition guidance is organized around that target."
  },
  {
    icon: "calendar",
    title: "Clear workout structure",
    text: "Workout plans include 4–6 training days plus the sets, reps, rest periods and recommended cardio."
  },
  {
    icon: "chart",
    title: "Tips when you want more",
    text: "Workout + Tips adds technique and execution guidance, general nutrition tips, cardio and progression strategies."
  },
  {
    icon: "message",
    title: "Only the support you choose",
    text: "Pick a workout option, add nutrition if you want it, or use a form check or routine update when needed."
  }
];

export function Benefits() {
  return (
    <section id="benefits" className="relative border-y border-white/[0.06] bg-white/[0.012] py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute right-[-12rem] top-1/2 -z-10 size-[30rem] -translate-y-1/2 rounded-full bg-pink-400/[0.045] blur-[125px]" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-20">
          <div className="lg:sticky lg:top-36">
            <SectionHeading
              eyebrow="Why Pioner"
              title="Structure first. Consistency follows."
              description="The goal is not to make fitness more complicated. It is to give you a clear system you can repeat, measure and improve."
            />
            <div className="mt-7 hidden max-w-md rounded-2xl border border-white/[0.07] bg-black/20 p-5 lg:block" data-reveal>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">Pioner method</p>
              <p className="mt-3 text-lg font-black leading-7 text-white">Build • Nutrition • Consistency</p>
              <p className="mt-2 text-sm leading-6 text-zinc-500">Three simple pillars, one personalized direction.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="group min-h-64 rounded-[1.7rem] border border-white/[0.08] bg-[#0c0c0f] p-6 transition duration-300 hover:-translate-y-1 hover:border-pink-200/20 hover:bg-white/[0.025] sm:p-7"
                data-reveal
                style={{ transitionDelay: `${index * 55}ms` }}
              >
                <span className="grid size-11 place-items-center rounded-2xl border border-pink-200/15 bg-pink-200/[0.055] text-pink-100 transition group-hover:scale-105">
                  <Icon name={benefit.icon} className="size-5" />
                </span>
                <p className="mt-8 text-[9px] font-black uppercase tracking-[0.22em] text-zinc-700">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-black tracking-tight text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-500">{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
