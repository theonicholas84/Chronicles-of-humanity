export function leaders(k, c) {
  const name = (offset) =>
    [
      "Dara",
      "Rana",
      "Oris",
      "Lysa",
      "Kara",
      "Ilya",
      "Nara",
      "Vey",
      "Raka",
      "Elen",
    ][(c.pos + offset) % 10] +
    " " +
    ["Sorin", "Mali", "Kelan", "Tara", "Rim", "Alva", "Faris", "Anor"][
      Math.floor(c.pos / 10 + offset) % 8
    ];
  return [k.king, name(1), name(6)];
}
export const offices = [
  "Takhta · langsung",
  "Tetua · loyalitas +1",
  "Saudagar · pajak +8%, loyalitas −1",
];
export const provinceMode = (layer, s) =>
  layer === 10 || (layer === 0 && s < 12);
export function important(e) {
  return (
    / · (melawan .* · |mendirikan |memasuki era |menerapkan )| menemukan /.test(
      e[2],
    ) || e[2].startsWith("melawan ")
  );
}
