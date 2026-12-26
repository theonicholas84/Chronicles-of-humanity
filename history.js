export const total = (w) => w.ks.reduce((a, k) => a + k.pop, 0);
export function log(w, k, s) {
  w.events.unshift([w.year, k?.id ?? -1, (k ? k.name + " · " : "") + s]);
  if (w.events.length > 3000) w.events.pop();
}
