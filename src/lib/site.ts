// Single source of truth for company and contact details.
// Values set to null are shown on the site as clearly marked placeholders
// until the real details are supplied.
export const site = {
  name: "Moderna MEP Design Review",
  shortName: "Moderna",
  descriptor: "Independent Engineering Design Review & Technical Consultancy",
  tagline: "Design Right. Build Better. Together.",
  positioning: ["Independent Review", "Engineering Assurance", "Technical Excellence"],
  coreMessage: "Independent Review. Better Engineering. Greater Confidence.",
  whatsappNumber: "919439393585",
  whatsappDisplay: "+91 94393 93585",
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  linkedinUrl: null as string | null,
} as const;

export const placeholders = {
  email: "[Email address to be added]",
  phone: "[Phone number to be added]",
  address: "[Office address to be added]",
  linkedin: "[LinkedIn page to be added]",
} as const;

export function whatsappUrl(message = "Hello Moderna MEP Design Review, I would like to enquire about a design review.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
