// Dates manipulées en chaînes locales "YYYY-MM-DD" pour éviter les décalages de fuseau.
export const pad = (n: number) => String(n).padStart(2, "0");
export const fmt = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
};
export const today = () => fmt(new Date());
export const addDays = (s: string, n: number) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return fmt(d);
};
export const diffDays = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 86400000);
export const weekday = (s: string) => parse(s).getDay(); // 0 dimanche
const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
export const dayName = (s: string) => DAYS[weekday(s)];
export const long = (s: string) => { const d = parse(s); return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
const ABBR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
export const short = (s: string) => { const d = parse(s); return `${d.getDate()} ${ABBR[d.getMonth()]}`; };
export const monthKey = (s: string) => s.slice(0, 7);
export const isLastFridayOfMonth = (s: string) => weekday(s) === 5 && parse(addDays(s, 7)).getMonth() !== parse(s).getMonth();
