import {bounds23} from "./frontier23.js"
export function edit(canvas, w, refresh) {
  const names = [
    "Samudra",
    "Air dangkal",
    "Pantai",
    "Dataran",
    "Hutan",
    "Gunung",
    "Gurun",
    "Salju",
  ];
  const palette = [
    "#174767",
    "#268394",
    "#e2ca86",
    "#94b963",
    "#649557",
    "#808477",
    "#d6ac62",
    "#cde3d9",
  ];
  let ui = document.createElement("div");
  ui.innerHTML =
    "<label>Terrain<select>" +
    names
      .map(
        (x, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === 3 ? "selected" : "") +
          ">" +
          x +
          "</option>",
      )
      .join("") +
    '</select></label><label>Radius<input type="range" min="0" max="5" value="2"></label><small>Usap peta untuk melukis. Ibu kota dan wilayah awal dilindungi. Mengganti seed, tipe atau jumlah kerajaan menghapus edit.</small><button>Urungkan sapuan</button>';
  canvas.after(ui);
  let stack = [],
    undo = ui.querySelector("button"),
    drag = false;
  undo.disabled = true;
  undo.onclick = () => {
    if (stack.length) {
      w.land = stack.pop();
      refresh();
      undo.disabled = !stack.length;
    }
  };
  canvas.style.touchAction = "none";
  const paint = (e) => {
    let box = canvas.getBoundingClientRect(),
      size=canvas.width/10,pad=(96-size)/2,
      x = pad+Math.floor(((e.clientX - box.left) * size) / box.width),
      y = pad+Math.floor(((e.clientY - box.top) * size) / box.height),
      r = Number(ui.querySelector("input").value),
      v = Number(ui.querySelector("select").value);
    for (let a = Math.max(0, x - r); a <= Math.min(95, x + r); a++)
      for (let b = Math.max(0, y - r); b <= Math.min(95, y + r); b++) {
        let i = b * 96 + a;
        if (bounds23(w,i)&&w.owner[i] < 0 && Math.hypot(a - x, b - y) <= r) {
          w.land[i] = v;
          let c = canvas.getContext("2d");
          c.fillStyle = palette[v];
          c.fillRect((a-pad) * 10, (b-pad) * 10, 10, 10);
        }
      }
  };
  canvas.onpointerdown = (e) => {
    if (drag) return;
    drag = true;
    canvas.setPointerCapture(e.pointerId);
    stack.push(w.land.slice());
    if (stack.length > 12) stack.shift();
    undo.disabled = false;
    paint(e);
  };
  canvas.onpointermove = (e) => {
    if (drag) paint(e);
  };
  canvas.onpointerup = canvas.onpointercancel = () => {
    drag = false;
    refresh();
  };
}
