import { additionalServices } from "../data/services";
import { Container } from "./Container";
import { Icon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function AdditionalServices({ onSelectService }) {
  return (
    <section id="services" className="border-y border-white/[0.06] bg-white/[0.012] py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-20">
          <SectionHeading
            eyebrow="Additional services"
            title="Extra help when you need it."
            description="Two simple one-time add-ons: form feedback or a routine update."
          />

          <div className="space-y-3">
            {additionalServices.map((service, index) => (
              <article
                key={service.name}
                className="group grid gap-5 rounded-[1.45rem] border border-white/[0.08] bg-[#0c0c0f] p-5 transition hover:border-pink-200/20 hover:bg-white/[0.025] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6"
                data-reveal
                style={{ transitionDelay: `${index * 55}ms` }}
              >
                <span className="grid size-11 place-items-center rounded-2xl border border-pink-200/15 bg-pink-200/[0.055] text-pink-100">
                  <Icon name={service.icon} className="size-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-black text-white">{service.name}</h3>
                    <span className="text-[8px] font-black uppercase tracking-[0.18em] text-zinc-700">One-time add-on</span>
                  </div>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">{service.description}</p>
                  <button
                    type="button"
                    onClick={() => onSelectService({ ...service, type: "service" })}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-black text-pink-100 transition hover:gap-3"
                  >
                    Prepare inquiry <Icon name="arrow" className="size-3.5" />
                  </button>
                </div>
                <div className="space-y-1.5 border-t border-white/[0.07] pt-4 sm:min-w-40 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 sm:text-right">
                  {service.prices.map((price) => (
                    <p key={price} className="text-sm font-black text-zinc-200">{price}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
