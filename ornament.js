const shapes = {
  rewrite: "M4 20 5 15 17 3 21 7 9 19ZM15 5 19 9M4 21H20",
  layer: "M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16",
  world: "M12 2a10 10 0 1 0 .01 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",
  realms: "M3 6 7 11 12 4 17 11 21 6 19 17H5ZM5 20H19",
  history: "M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20",
  gift: "M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9Z",
  registry: "M9 21H15M9 18H15M9 15C-3 -1 27 -1 15 15ZM12 14V10",
  modes: "M12 2 21 6V12Q21 18 12 22Q3 18 3 12V6ZM12 6V18M7 10H17",
  fit: "M2 9V3H8M16 3H22V9M22 15V21H16M8 21H2V15M12 9 15 12 12 15 9 12Z",
  create: "M12 3V21M3 12H21",
  load: "M6 4V20L20 12Z",
  library: "M4 3V21M9 3V21M14 4L20 20",
  settings: "M3 7H9M14 7H21M3 17H13M18 17H21M9 5H14V9H9ZM13 15H18V19H13Z",
};
export const icon = (id) =>
  '<svg class="sigil" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  shapes[id] +
  '"/></svg>';
