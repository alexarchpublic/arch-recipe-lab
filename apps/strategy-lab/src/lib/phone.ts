/**
 * The phone number a visitor typed, tidied, or "" when it could not be
 * dialled: digits with the usual separators and an optional leading +,
 * 7 to 15 digits in all (15 is the longest an international number can be).
 * HubSpot's form field takes 7 to 20 characters, so a number typed with more
 * separators than that is sent as its digits alone.
 */
export function cleanPhone(value: string): string {
  const v = value.trim().replace(/\s+/g, " ");
  if (!/^\+?[\d ().-]+$/.test(v)) return "";
  const digits = v.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return "";
  return v.length <= 20 ? v : `${v.startsWith("+") ? "+" : ""}${digits}`;
}
