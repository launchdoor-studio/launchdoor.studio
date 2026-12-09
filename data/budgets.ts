/**
 * Budget ranges for the contact form. Visitors in India see rupee ranges set
 * for the Indian market; everyone else sees dollars. Both sets are accepted
 * by /api/contact, and the chosen value (with its currency) goes in the email.
 */
export type Currency = "USD" | "INR";

export const NOT_SURE = "Not sure yet";

export const budgetRanges: Record<Currency, string[]> = {
  USD: ["< $10k", "$10k — $25k", "$25k — $50k", "$50k — $100k", "$100k+"],
  INR: ["Under ₹50k", "₹50k — ₹1.5L", "₹1.5L — ₹4L", "₹4L — ₹10L", "₹10L+"],
};

export const allBudgets = new Set([
  ...budgetRanges.USD,
  ...budgetRanges.INR,
  NOT_SURE,
]);

/** Picks the currency from Vercel's two-letter country code. */
export function currencyForCountry(
  country: string | null | undefined,
): Currency {
  return country?.toUpperCase() === "IN" ? "INR" : "USD";
}
