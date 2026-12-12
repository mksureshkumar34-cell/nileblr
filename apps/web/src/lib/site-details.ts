// Published contact details for the institute.
// Single source of truth for the availability block, the footer, and SEO
// structured data so the same numbers can't drift apart again.
export const SITE_DETAILS = {
  name: "Nile Institute of Languages and Education",
  addressLine2: "#38/1A, 9th Main, Malleshpalya, Bangalore, Karnataka. 560075. India",
  phone: "08049598416",
  mobile: ["90198 91318", "9844908388"],
  email: "nile.blr@gmail.com",
  hours: [
    "Open Monday to Saturday: 8.30 AM - 1.00 PM and 3.00 PM - 7.30 PM",
    "Open on Sunday: 8.30 AM - 1.00 PM"
  ]
} as const;

export function telHref(value: string): string {
  return `tel:${value.replace(/[^\d+]/g, "")}`;
}
