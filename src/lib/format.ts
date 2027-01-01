/**
 * Persian-facing formatting helpers for the landing page.
 *
 * The product renders numbers with Persian digits (`toPersianDigits` in the
 * app); the landing follows the same convention so prices and statistics read
 * as one product. Prices use the Persian thousands separator (U+066C), not a
 * Latin comma.
 */
const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function faDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}

export const toFaDigits = faDigits;

export function toEnDigits(value: string | number): string {
  return String(value).replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)));
}

/** 1540000 → «۱٬۵۴۰٬۰۰۰» */
export function faNumber(value: number): string {
  return faDigits(value.toLocaleString("en-US")).replace(/,/g, "٬");
}

/** Toman amount without the unit; the UI adds «تومان» where it reads better. */
export function toman(value: number): string {
  return faNumber(value);
}

export function formatToman(value: number): string {
  return `${faDigits(Math.round(value).toLocaleString("en-US"))} تومان`;
}
