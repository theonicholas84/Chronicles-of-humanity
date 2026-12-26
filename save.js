export function decode(raw) {
  let w = JSON.parse(raw),
    int = (x, m) => Number.isInteger(x) && x >= 0 && x <= m,
    str = (s) => typeof s === "string" && s.length <= 240;
  if (
    w.v !== 1 ||
    !str(w.seed) ||
    !str(w.name) ||
    !int(w.year, 1e8) ||
    !int(w.state, 4294967295) ||
    !int(w.cap, 6) ||
    !int(w.type, 4) ||
    ![w.war, w.plague, w.famine].every((x) => typeof x === "boolean") ||
    !Array.isArray(w.ks) ||
    w.ks.length < 4 ||
    w.ks.length > 6 ||
    !int(w.until, 1e8 + 25) ||
    !(
      w.favor === -1 ||
      (int(w.favor, w.ks.length - 1) &&
        w.until > w.year &&
        w.until <= w.year + 25)
    ) ||
    ![w.land, w.owner].every((a) => Array.isArray(a) && a.length === 9216) ||
    !w.land.every((v) => int(v, 7)) ||
    !w.owner.every(
      (v, i) => v === -1 || (int(v, w.ks.length - 1) && w.land[i] > 1),
    ) ||
    !w.ks.every(
      (k, i) =>
        k.id === i &&
        int(k.pos, 9215) &&
        w.owner[k.pos] === i &&
        str(k.name) &&
        str(k.king) &&
        int(k.age, 84) &&
        int(k.trait, 2) &&
        int(k.n, 1e8) &&
        int(k.since, w.year) &&
        Number.isFinite(k.tech) &&
        k.tech >= 0 &&
        k.tech <= 6 &&
        int(k.pop, 1e6) &&
        k.pop > 0 &&
        int(k.food, 1e6) &&
        typeof k.crisis === "boolean",
    ) ||
    !Array.isArray(w.events) ||
    w.events.length > 3000 ||
    !w.events.every(
      (e) =>
        Array.isArray(e) &&
        int(e[0], w.year) &&
        (e[1] === -1 || int(e[1], w.ks.length - 1)) &&
        str(e[2]),
    )
  )
    throw Error("Format atau versi save tidak cocok");
  return w;
}
export function save(w, key) {
  let raw = JSON.stringify(w);
  decode(raw);
  localStorage.setItem(key, raw);
}
export function library() {
  return Object.keys(localStorage)
    .filter((k) => /^coh-\d+$/.test(k))
    .sort()
    .reverse()
    .map((key) => {
      try {
        return { key, w: decode(localStorage.getItem(key)) };
      } catch {
        return { key };
      }
    });
}
