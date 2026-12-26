import { readFileSync, readdirSync, writeFileSync } from "node:fs";
export default {
  plugins: [
    {
      name: "offline",
      apply: "build",
      closeBundle() {
        const urls = [
          "/",
          "/manifest.webmanifest",
          "/192.png",
          "/512.png",
          ...readdirSync("dist/assets").map((s) => "/assets/" + s),
        ];
        writeFileSync(
          "dist/sw.js",
          "const urls=" +
            JSON.stringify(urls) +
            ',key="coh-' +
            Date.now() +
            '";\n' +
            readFileSync("worker.txt", "utf8"),
        );
      },
    },
  ],
};
