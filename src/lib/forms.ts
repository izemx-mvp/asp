/** Keeps digits and a leading +, and accepts Arabic-Indic digits. */
export function normalizePhone(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/\(0\)/g, "")
    .replace(/[\s.\-()/‎‏]/g, "");
}

/** Moroccan numbers: 05/06/07/08 + 8 digits, or the same with +212 / 00212. */
export const isMoroccanPhone = (value: string): boolean =>
  /^(?:(?:\+|00)212|0)[5-8]\d{8}$/.test(normalizePhone(value));

export const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

/** One "Label : value" line per filled field, under an opening sentence. */
export function buildMessage(intro: string, rows: [label: string, value: string][]): string {
  const lines = rows
    .map(([label, value]) => [label, value.trim()] as const)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label.replace(/\s*[?؟]$/, "")} : ${value}`);
  return [intro, "", ...lines].join("\n");
}
