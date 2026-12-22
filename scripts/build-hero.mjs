import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
const dir = "assets/hero";
if (existsSync(dir)) {
  const parts = readdirSync(dir).filter(f => f.startsWith("hero.b64.")).sort();
  const b64 = parts.map(f => readFileSync(`${dir}/${f}`, "utf8")).join("");
  writeFileSync("dist/hero.mp4", Buffer.from(b64, "base64"));
  console.log(`hero.mp4 assembled from ${parts.length} chunks`);
}
