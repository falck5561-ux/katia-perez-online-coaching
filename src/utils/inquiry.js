export const inquiryGoals = [
  "Build muscle",
  "Lose body fat",
  "Get stronger",
  "Improve consistency",
  "Train with structure"
];

export function formatOfferPrice(offer) {
  if (offer.type === "service") {
    return offer.selectedPrice || offer.prices?.[0] || "";
  }

  return `${offer.price}${offer.cadence === "one-time" ? " one-time" : ` ${offer.cadence}`}`;
}

export function buildInquiryMessage(offer, goal) {
  if (!offer) {
    return "Hi Katia! 👋 I found PIONER and I’m interested in online coaching. I’d love to learn which option would fit me best and what the next steps are.";
  }

  const goalLine = goal ? ` My main goal is to ${goal.toLowerCase()}.` : "";
  const price = formatOfferPrice(offer);
  const offerType = offer.type === "service" ? "service" : "plan";

  return `Hi Katia! 👋 I’m interested in the ${offer.name} ${offerType}${price ? ` (${price})` : ""}.${goalLine} I’d love to get started and learn the next steps.`;
}

export async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  return copied;
}
