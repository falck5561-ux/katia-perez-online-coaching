import { useEffect, useMemo, useRef, useState } from "react";
import { coachingPlans } from "../data/services";
import { siteConfig } from "../data/site";
import { buildInquiryMessage, copyToClipboard, inquiryGoals } from "../utils/inquiry";
import { Icon } from "./Icons";

function OfferPicker({ selectedOffer, onSelect }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {coachingPlans.map((plan) => {
        const selected = selectedOffer?.name === plan.name;

        return (
          <button
            key={plan.name}
            type="button"
            onClick={() => onSelect({ ...plan, type: "plan" })}
            className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
              selected
                ? "border-pink-200/30 bg-pink-200/[0.08] shadow-[0_12px_35px_rgba(244,114,182,0.06)]"
                : "border-white/[0.08] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.04]"
            }`}
          >
            <span className="min-w-0">
              <span className="block truncate text-sm font-black text-white">{plan.name}</span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.15em] text-zinc-600">
                {plan.price} {plan.cadence === "one-time" ? "one-time" : plan.cadence}
              </span>
            </span>
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full border transition ${
                selected ? "border-pink-200/30 bg-pink-200/10 text-pink-100" : "border-white/10 text-zinc-700"
              }`}
            >
              {selected ? <Icon name="check" className="size-3.5" strokeWidth={2.4} /> : <span className="size-1.5 rounded-full bg-current" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function InquiryModal({ offer, open, onClose, onOfferChange }) {
  const [goal, setGoal] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const dialogRef = useRef(null);
  const selectedOffer = offer;

  const message = useMemo(() => buildInquiryMessage(selectedOffer, goal), [selectedOffer, goal]);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => dialogRef.current?.focus(), 30);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setCopied(false);
      setCopyError(false);
    }
  }, [open, selectedOffer?.name]);

  if (!open) return null;

  const handleInstagram = async () => {
    const copyPromise = copyToClipboard(message);
    window.open(siteConfig.instagramUrl, "_blank", "noopener,noreferrer");

    try {
      const didCopy = await copyPromise;
      setCopied(didCopy);
      setCopyError(!didCopy);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  const serviceHasPriceOptions = selectedOffer?.type === "service" && selectedOffer?.prices?.length > 1;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-md"
        aria-label="Close coaching inquiry"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        tabIndex={-1}
        className="inquiry-sheet relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[2rem] border border-white/10 bg-[#0b0b0e] shadow-[0_-24px_90px_rgba(0,0,0,0.55)] outline-none sm:max-w-2xl sm:rounded-[2rem] sm:shadow-[0_35px_120px_rgba(0,0,0,0.7)]"
      >
        <div className="relative overflow-hidden border-b border-white/[0.07] px-5 pb-5 pt-6 sm:px-7 sm:pt-7">
          <div className="pointer-events-none absolute -right-20 -top-20 size-52 rounded-full bg-pink-300/[0.09] blur-[70px]" />
          <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-white/15 sm:hidden" />

          <div className="relative flex items-start justify-between gap-5">
            <div className="flex min-w-0 items-center gap-3.5">
              <img src={siteConfig.brandMark} alt="" className="size-12 shrink-0 rounded-2xl object-cover ring-1 ring-white/10" />
              <div className="min-w-0">
                <p className="text-[9px] font-black uppercase tracking-[0.24em] text-pink-200">Smart inquiry</p>
                <h2 id="inquiry-title" className="mt-1 text-xl font-black tracking-[-0.035em] text-white sm:text-2xl">
                  {selectedOffer ? "Your message is ready." : "Choose your coaching path."}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-500 transition hover:bg-white/[0.06] hover:text-white"
              aria-label="Close"
            >
              <Icon name="x" className="size-4" strokeWidth={2.1} />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {!selectedOffer && (
            <div>
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.19em] text-white">Select a plan</p>
                  <p className="mt-1 text-xs leading-5 text-zinc-600">Pick one now. You can still change your mind when you talk with Katia.</p>
                </div>
                <span className="hidden rounded-full border border-white/[0.08] px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.16em] text-zinc-600 sm:inline-flex">USD</span>
              </div>
              <OfferPicker selectedOffer={selectedOffer} onSelect={onOfferChange} />
            </div>
          )}

          {selectedOffer && (
            <>
              <div className="flex items-start justify-between gap-4 rounded-[1.4rem] border border-pink-200/15 bg-gradient-to-br from-pink-200/[0.07] to-transparent p-4 sm:p-5">
                <div className="flex min-w-0 gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-pink-200/15 bg-pink-200/[0.06] text-pink-100">
                    <Icon name={selectedOffer.icon || "spark"} className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-pink-200">Selected</p>
                    <h3 className="mt-1 truncate text-lg font-black text-white">{selectedOffer.name}</h3>
                    <p className="mt-1 text-xs text-zinc-600">{selectedOffer.description}</p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="brand-metal-text max-w-28 text-xl font-black">
                    {selectedOffer.type === "service"
                      ? selectedOffer.selectedPrice || selectedOffer.prices?.[0]
                      : selectedOffer.price}
                  </p>
                  <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-zinc-700">
                    {selectedOffer.type === "service" ? "one-time service" : "one-time"}
                  </p>
                </div>
              </div>

              {serviceHasPriceOptions && (
                <div className="mt-5">
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-zinc-600">Choose an option</p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {selectedOffer.prices.map((price) => {
                      const active = (selectedOffer.selectedPrice || selectedOffer.prices[0]) === price;

                      return (
                        <button
                          key={price}
                          type="button"
                          onClick={() => onOfferChange({ ...selectedOffer, selectedPrice: price })}
                          className={`rounded-xl border px-3.5 py-3 text-left text-xs font-bold transition ${
                            active
                              ? "border-pink-200/25 bg-pink-200/[0.06] text-white"
                              : "border-white/[0.08] bg-white/[0.02] text-zinc-500 hover:text-zinc-200"
                          }`}
                        >
                          {price}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-zinc-600">Optional goal</p>
                    <p className="mt-1 text-xs text-zinc-700">One tap personalizes the message. No typing required.</p>
                  </div>
                  {goal && (
                    <button type="button" onClick={() => setGoal("")} className="text-[9px] font-black uppercase tracking-[0.15em] text-zinc-600 hover:text-white">
                      Clear
                    </button>
                  )}
                </div>
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
                  {inquiryGoals.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setGoal(item)}
                      className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                        goal === item
                          ? "border-pink-200/25 bg-pink-200/[0.08] text-pink-100"
                          : "border-white/[0.08] bg-white/[0.02] text-zinc-600 hover:text-white"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-[1.35rem] border border-white/[0.08] bg-black/25 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-600">Message preview</p>
                  <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-700">
                    <Icon name="copy" className="size-3" /> Auto-copies
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{message}</p>
              </div>
            </>
          )}
        </div>

        <div className="border-t border-white/[0.07] bg-black/20 px-5 py-4 sm:px-7 sm:py-5">
          {selectedOffer ? (
            <div className="grid gap-2.5 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                onClick={handleInstagram}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-100 via-rose-100 to-zinc-100 px-5 py-3.5 text-sm font-black text-zinc-950 transition hover:-translate-y-0.5 hover:shadow-[0_16px_45px_rgba(244,114,182,0.12)]"
              >
                <Icon name="instagram" className="size-4" />
                Copy message & open Instagram
                <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onOfferChange(null)}
                className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-3 text-xs font-black text-zinc-500 transition hover:text-white"
              >
                Change plan
              </button>
            </div>
          ) : (
            <p className="text-center text-xs leading-5 text-zinc-600">Choose a plan above to prepare your Instagram message.</p>
          )}

          {(copied || copyError) && (
            <div className={`mt-3 flex items-center justify-center gap-2 text-center text-[10px] font-bold ${copied ? "text-emerald-300" : "text-amber-300"}`}>
              <Icon name={copied ? "check" : "info"} className="size-3.5" />
              {copied ? "Message copied — paste it into Katia’s DM and tap Send." : "Instagram opened. Copy the message preview manually if your browser blocked clipboard access."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
