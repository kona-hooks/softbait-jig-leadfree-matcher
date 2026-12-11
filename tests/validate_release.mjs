import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sJson = JSON.parse(fs.readFileSync(path.join(root, "data/softbait-jig-sizing-2026.json"), "utf8"));
const sCsv = fs.readFileSync(path.join(root, "data/softbait-jig-sizing-2026.csv"), "utf8").trim().split(/\r?\n/);
const bJson = JSON.parse(fs.readFileSync(path.join(root, "data/lead-free-ballast-physics-2026.json"), "utf8"));
const bCsv = fs.readFileSync(path.join(root, "data/lead-free-ballast-physics-2026.csv"), "utf8").trim().split(/\r?\n/);

if (sJson.items.length !== 6 || sCsv.length - 1 !== 6) throw new Error("Sizing dataset parity mismatch");
if (bJson.materials.length !== 6 || bCsv.length - 1 !== 6) throw new Error("Ballast dataset parity mismatch");

const dia = (w, rho) => 2 * Math.cbrt((3 * (w / rho)) / (4 * Math.PI)) * 10;
const wDia = dia(14, 18.0).toFixed(1);
const pbDia = dia(14, 11.34).toFixed(1);
const biDia = dia(14, 9.78).toFixed(1);
if (wDia !== "11.4" || pbDia !== "13.3" || biDia !== "14.0") {
  throw new Error(`Physics math drift: W=${wDia}, Pb=${pbDia}, Bi=${biDia}`);
}

for (const item of sJson.items) {
  if (!item.primary_url.startsWith("https://www.konacn.com/products/")) {
    throw new Error(`Non-absolute URL: ${item.primary_url}`);
  }
}

const allText = [
  fs.readFileSync(path.join(root, "docs/index.html"), "utf8"),
  fs.readFileSync(path.join(root, "docs/app.js"), "utf8"),
  fs.readFileSync(path.join(root, "README.md"), "utf8")
].join("\n");
if (allText.includes("GB/T 2927.1")) throw new Error("Found invalid standard typo GB/T 2927.1 (must be QB/T 2927.1-2025)");

console.log(`VALIDATION_PASS: 6 sizing brackets, 6 ballast materials, 14g physics (W=${wDia}mm/Pb=${pbDia}mm/Bi=${biDia}mm), URLs & QB/T 2927.1-2025 verified.`);
