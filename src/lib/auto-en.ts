/*
 * Автоперевод коротких полей казино на английский: «Bis zu 24 Std.» → «Up to 24 hrs»,
 * «250 % bis zu 3.000 €» → «250% up to €3,000». Работает, пока в админке
 * не заполнено английское поле. Без зависимостей - используется и в админке.
 */

const filled = (v: string | undefined): v is string => typeof v === "string" && v.trim() !== "";

const PHRASES: [RegExp, string][] = [
  [/ohne Umsatzbedingungen/gi, "no wagering"],
  [/ohne Umsatz/gi, "no wagering"],
  [/umsatzfrei/gi, "wager-free"],
  [/ohne Einzahlung/gi, "no deposit"],
  [/auf die erste Einzahlung/gi, "on your first deposit"],
  [/jede Woche/gi, "every week"],
  [/jeden Freitag/gi, "every Friday"],
  [/bis zu/gi, "up to"],
  [/\bbis\b/gi, "up to"],
  [/Freispiele\b|Freispielen\b/gi, "free spins"],
  [/VIP-Bonus/gi, "VIP bonus"],
  [/Reload-Bonus/gi, "reload bonus"],
  [/\bsofort\b/gi, "instant"],
  [/\bWerktage\b/gi, "working days"],
  [/\bStunden\b/gi, "hours"],
  [/\bStd\.?/gi, "hrs"],
  [/\bMin\.(?=\s|$)/gi, "min"],
  [/\bTage\b/gi, "days"],
  [/\bTag\b/gi, "day"],
  [/\bDeutschland\b/gi, "Germany"],
  [/\bund\b/gi, "and"],
];

/** Немецкие числа и суммы → английские: «3.000 €» → «€3,000», «250 %» → «250%» */
function numbers(s: string) {
  return s
    .replace(/\b(\d{1,3})\.(\d{3})\b/g, "$1,$2")
    .replace(/(\d+),(\d{1,2})(?!\d)/g, "$1.$2")
    .replace(/(\d[\d,.]*)\s?€/g, "€$1")
    .replace(/(\d)\s+%/g, "$1%");
}

export function autoEn(value: string) {
  if (!filled(value)) return value;
  let out = numbers(value);
  for (const [re, en] of PHRASES) {
    // Заглавная буква сохраняется только в начале строки: «Bis zu 24 Std.» → «Up to 24 hrs», «< 10 Min.» → «< 10 min»
    out = out.replace(re, (m: string, ...rest: unknown[]) => {
      const offset = rest[rest.length - 2] as number;
      return offset === 0 && m[0] !== m[0].toLowerCase() ? en[0].toUpperCase() + en.slice(1) : en;
    });
  }
  // «1 hrs» → «1 hr», «1 days» → «1 day»
  return out.replace(/(^|[^\d.,])1 (hr|day)s\b/g, (_, before: string, unit: string) => `${before}1 ${unit}`);
}

