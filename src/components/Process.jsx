import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    number: "01",
    title: "Choose what fits you",
    text: "Pick one of the three workout options or an additional service directly on the site. No need to remember the name or price."
  },
  {
    number: "02",
    title: "We prepare the DM",
    text: "PIONER builds a clean Instagram message with the service you selected and, if you want, your primary goal."
  },
  {
    number: "03",
    title: "Open, paste, send",
    text: "Your message is copied automatically when Instagram opens. Paste it into Katia’s DM, tap Send and continue from there."
  }
];

export function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="From plan to conversation in three taps."
          description="The contact flow is designed to remove unnecessary typing and make starting coaching feel as simple as choosing what you want."
          align="center"
        />

        <div className="relative mt-12 grid gap-4 lg:grid-cols-3">
          <div className="pointer-events-none absolute left-[16.5%] right-[16.5%] top-8 hidden h-px bg-gradient-to-r from-transparent via-pink-200/20 to-transparent lg:block" />
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="relative rounded-[1.65rem] border border-white/[0.08] bg-[#0c0c0f] p-6 text-center sm:p-7"
              data-reveal
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <span className="mx-auto grid size-16 place-items-center rounded-full border border-pink-200/20 bg-[#0a0a0d] text-sm font-black text-pink-100 shadow-[0_0_35px_rgba(244,114,182,0.08)]">{step.number}</span>
              <h3 className="mt-6 text-xl font-black tracking-tight text-white">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-zinc-500">{step.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
