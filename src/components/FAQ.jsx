import { useState } from "react";
import { siteConfig } from "../data/site";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    question: "How do I get started?",
    answer: "Choose one of the available services on this website. PIONER prepares a personalized inquiry message and copies it when Instagram opens, so you only need to paste it into Katia’s DM and tap Send."
  },
  {
    question: "Does the website send the Instagram DM automatically?",
    answer: "The website prepares and copies the message for you, then opens Katia’s Instagram. Instagram still requires you to paste and send the DM from your own account."
  },
  {
    question: "Are these services online?",
    answer: "Yes. The workout plans, nutrition guidance, form checks and routine updates are offered online."
  },
  {
    question: "Are the prices shown in U.S. dollars?",
    answer: "Yes. All prices on this website are shown in USD."
  },
  {
    question: "Can I update my routine later?",
    answer: "Yes. A Routine Update is available as a one-time service for $30."
  },
  {
    question: "Is the nutrition guidance medical advice?",
    answer: "No. Nutrition guidance is intended for general fitness and educational purposes and is not a substitute for medical care or medical nutrition therapy."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="border-y border-white/[0.06] bg-white/[0.012] py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.76fr_1.24fr] lg:gap-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Everything you need before you start."
          description={`Quick answers about the programs, pricing and how PIONER online coaching with ${siteConfig.instagramHandle} works.`}
        />

        <div className="space-y-3" data-reveal>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article key={faq.question} className={`overflow-hidden rounded-[1.35rem] border transition ${isOpen ? "border-pink-200/20 bg-pink-200/[0.035]" : "border-white/[0.08] bg-[#0c0c0f] hover:border-white/15"}`}>
                <button type="button" onClick={() => setOpenIndex(isOpen ? -1 : index)} className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6" aria-expanded={isOpen}>
                  <span className="text-sm font-black text-white sm:text-base">{faq.question}</span>
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-500 transition ${isOpen ? "rotate-45 bg-pink-200/[0.07] text-pink-100" : ""}`}>+</span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-2xl px-5 pb-5 pr-12 text-sm leading-6 text-zinc-500 sm:px-6 sm:pb-6 sm:pr-14">{faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
