/** Holiday / special opening hours. Shared by the "open today" widgets, the footer and schema.org. */
export type Hours = { days: number[]; open: string; close: string };
export type Special = { date: string; closed?: boolean; open?: string; close?: string; label?: string; labelEn?: string; note?: string; noteEn?: string };

/** Today's date in Reykjavík (Iceland is on UTC all year). */
export const todayISO = (d = new Date()) => d.toISOString().slice(0, 10);

/** What applies today: a special day if there is one, otherwise the normal weekly hours. */
export function hoursToday(hours: Hours[], special: Special[], d = new Date()): { closed: boolean; open?: string; close?: string; special?: Special } {
  const sp = special.find((x) => x.date === todayISO(d));
  if (sp) return sp.closed || !sp.open ? { closed: true, special: sp } : { closed: false, open: sp.open, close: sp.close, special: sp };
  const h = hours.find((x) => x.days.includes(d.getUTCDay()));
  return h ? { closed: false, open: h.open, close: h.close } : { closed: true };
}

/** Special days from today up to `days` ahead, in date order. */
export function upcomingSpecial(special: Special[], days = 30, d = new Date()): Special[] {
  const from = todayISO(d), to = todayISO(new Date(d.getTime() + days * 864e5));
  return special.filter((x) => x.date >= from && x.date <= to).sort((a, b) => a.date.localeCompare(b.date));
}

const MON = { is: ['jan.', 'feb.', 'mars', 'apr.', 'maí', 'júní', 'júlí', 'ág.', 'sept.', 'okt.', 'nóv.', 'des.'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
export function shortDate(iso: string, lang: 'is' | 'en') {
  const [, m, dd] = iso.split('-').map(Number);
  return lang === 'en' ? `${MON.en[m - 1]} ${dd}` : `${dd}. ${MON.is[m - 1]}`;
}
