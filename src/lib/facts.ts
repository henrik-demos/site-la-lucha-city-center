// facts.json is copied from ../facts.json before every build (npm prebuild); it is the only content source.
import facts from '../data/facts.json';
export default facts;

const DAY_INDEX: Record<string, number> = { Sonntag: 0, Montag: 1, Dienstag: 2, Mittwoch: 3, Donnerstag: 4, Freitag: 5, Samstag: 6 };
/** Hours as [open, close] per weekday, index 0 = Sonntag (JS getDay order). */
export const hoursByIndex: [string, string][] = (() => {
  const out: [string, string][] = Array(7);
  for (const r of facts.hours.table) out[DAY_INDEX[r.day]] = [r.open, r.close];
  return out;
})();
export const DAY_INDEX_OF = DAY_INDEX;
export const telHref = 'tel:' + facts.phone.value.replace(/\s+/g, '');
