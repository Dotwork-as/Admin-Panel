export interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
  format: string;
}

export const COUNTRIES: readonly Country[] = [
  { code: "IR", name: "Iran", dialCode: "+98", flag: "🇮🇷", format: "### ### ####" },
  { code: "US", name: "United States", dialCode: "+1", flag: "🇺🇸", format: "### ### ####" },
  { code: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦", format: "### ### ####" },
  { code: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧", format: "#### ### ###" },
  { code: "DE", name: "Germany", dialCode: "+49", flag: "🇩🇪", format: "### ### ####" },
  { code: "FR", name: "France", dialCode: "+33", flag: "🇫🇷", format: "# ## ## ## ##" },
  { code: "IT", name: "Italy", dialCode: "+39", flag: "🇮🇹", format: "### ### ####" },
  { code: "ES", name: "Spain", dialCode: "+34", flag: "🇪🇸", format: "### ### ###" },
  { code: "NL", name: "Netherlands", dialCode: "+31", flag: "🇳🇱", format: "## ### ####" },
  { code: "BE", name: "Belgium", dialCode: "+32", flag: "🇧🇪", format: "### ### ###" },
  { code: "SE", name: "Sweden", dialCode: "+46", flag: "🇸🇪", format: "## ### ## ##" },
  { code: "NO", name: "Norway", dialCode: "+47", flag: "🇳🇴", format: "### ## ###" },
  { code: "DK", name: "Denmark", dialCode: "+45", flag: "🇩🇰", format: "## ## ## ##" },
  { code: "FI", name: "Finland", dialCode: "+358", flag: "🇫🇮", format: "## ### ####" },
  { code: "PL", name: "Poland", dialCode: "+48", flag: "🇵🇱", format: "### ### ###" },
  { code: "RU", name: "Russia", dialCode: "+7", flag: "🇷🇺", format: "### ### ## ##" },
  { code: "TR", name: "Turkey", dialCode: "+90", flag: "🇹🇷", format: "### ### ## ##" },
  { code: "AE", name: "UAE", dialCode: "+971", flag: "🇦🇪", format: "## ### ####" },
  { code: "SA", name: "Saudi Arabia", dialCode: "+966", flag: "🇸🇦", format: "## ### ####" },
  { code: "EG", name: "Egypt", dialCode: "+20", flag: "🇪🇬", format: "### ### ####" },
  { code: "IL", name: "Israel", dialCode: "+972", flag: "🇮🇱", format: "## ### ####" },
  { code: "IN", name: "India", dialCode: "+91", flag: "🇮🇳", format: "##### #####" },
  { code: "CN", name: "China", dialCode: "+86", flag: "🇨🇳", format: "### #### ####" },
  { code: "JP", name: "Japan", dialCode: "+81", flag: "🇯🇵", format: "## #### ####" },
  { code: "KR", name: "South Korea", dialCode: "+82", flag: "🇰🇷", format: "## #### ####" },
  { code: "SG", name: "Singapore", dialCode: "+65", flag: "🇸🇬", format: "#### ####" },
  { code: "HK", name: "Hong Kong", dialCode: "+852", flag: "🇭🇰", format: "#### ####" },
  { code: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺", format: "### ### ###" },
  { code: "NZ", name: "New Zealand", dialCode: "+64", flag: "🇳🇿", format: "## ### ####" },
  { code: "BR", name: "Brazil", dialCode: "+55", flag: "🇧🇷", format: "## ##### ####" },
  { code: "MX", name: "Mexico", dialCode: "+52", flag: "🇲🇽", format: "### ### ####" },
];

const COUNTRIES_BY_DIAL_LENGTH = [...COUNTRIES].sort(
  (a, b) => b.dialCode.length - a.dialCode.length,
);

export function getDefaultCountry(code: string): Country {
  return COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
}

export function findCountryFromRaw(raw: string, fallbackCode: string): Country {
  if (!raw) return getDefaultCountry(fallbackCode);
  const cleaned = raw.startsWith("+") ? raw : `+${raw.replace(/\D/g, "")}`;
  for (const country of COUNTRIES_BY_DIAL_LENGTH) {
    if (cleaned.startsWith(country.dialCode)) return country;
  }
  return getDefaultCountry(fallbackCode);
}

export function formatNationalNumber(digits: string, pattern: string): string {
  if (!digits) return "";
  let result = "";
  let cursor = 0;
  for (const char of pattern) {
    if (char === "#") {
      if (cursor >= digits.length) break;
      result += digits[cursor];
      cursor += 1;
    } else if (cursor < digits.length) {
      result += char;
    }
  }
  if (cursor < digits.length) result += digits.slice(cursor);
  return result;
}

export function getMaxNationalDigits(pattern: string): number {
  return Math.max((pattern.match(/#/g) ?? []).length, 15);
}

export function buildRawValue(country: Country, nationalDigits: string): string {
  if (!nationalDigits) return "";
  return `${country.dialCode}${nationalDigits}`;
}

export function extractNationalDigits(raw: string, country: Country): string {
  const allDigits = raw.replace(/\D/g, "");
  const dialDigits = country.dialCode.replace(/\D/g, "");
  return allDigits.startsWith(dialDigits) ? allDigits.slice(dialDigits.length) : "";
}
