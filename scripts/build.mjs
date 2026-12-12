// Fetch INE Frontur (tourists arriving in Spain by country of residence,
// table 10822) from INE's JSON API and write data/*.csv.
// Run: node scripts/build.mjs   (Node 22, no dependencies)
import { writeFileSync, mkdirSync } from "node:fs";

const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const URL = "https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/10822?nult=999";
const NAMES = {
  "Total": "All countries", "Alemania": "Germany", "Bélgica": "Belgium", "Francia": "France",
  "Irlanda": "Ireland", "Italia": "Italy", "Países Bajos": "Netherlands", "Países Nórdicos": "Nordic countries",
  "Portugal": "Portugal", "Reino Unido": "United Kingdom", "Rusia": "Russia", "Suiza": "Switzerland",
  "Resto de Europa": "Rest of Europe", "Estados Unidos de América": "United States",
  "Resto América": "Rest of the Americas", "Resto del Mundo": "Rest of the world",
};

const res = await fetch(URL, { headers: { "User-Agent": UA } });
if (!res.ok) throw new Error(`INE: HTTP ${res.status}`);
const text = await res.text();
mkdirSync("archive", { recursive: true });
writeFileSync("archive/ine-frontur-10822.json", text);

// Each series is "<country>. Turista. <measure>. Total Nacional."; keep the
// monthly count ("Dato base") and INE's year-on-year change ("Tasa de variación anual").
const series = JSON.parse(text);
const count = new Map(), change = new Map();
for (const s of series) {
  const [place, , measure] = s.Nombre.split(". ").map((x) => x.trim());
  const name = NAMES[place];
  if (!name) throw new Error(`unknown country in INE series: ${place}`);
  const target = measure === "Dato base" ? count : measure === "Tasa de variación anual" ? change : null;
  if (!target) continue;
  for (const d of s.Data) {
    if (d.Valor === null || d.Secreto) continue;
    target.set(`${d.Anyo}-${String(d.FK_Periodo).padStart(2, "0")}|${name}`, d.Valor);
  }
}
const order = Object.values(NAMES);
const keys = [...count.keys()].sort((a, b) => {
  const [ma, na] = a.split("|"), [mb, nb] = b.split("|");
  return ma.localeCompare(mb) || order.indexOf(na) - order.indexOf(nb);
});
if (keys.length < 1500) throw new Error(`only ${keys.length} monthly rows`);

mkdirSync("data", { recursive: true });
const monthly = ["date,country_of_residence,tourists,change_on_year_pct"];
for (const k of keys) {
  const [month, name] = k.split("|");
  monthly.push([`${month}-01`, name, Math.round(count.get(k)), change.get(k) ?? ""].join(","));
}
writeFileSync("data/monthly.csv", monthly.join("\n") + "\n");

// Calendar-year totals, complete years only.
const months = new Map(), sums = new Map();
for (const k of keys) {
  const [month, name] = k.split("|"), y = month.slice(0, 4), key = `${y}|${name}`;
  sums.set(key, (sums.get(key) ?? 0) + count.get(k));
  months.set(key, (months.get(key) ?? 0) + 1);
}
const annual = ["year,country_of_residence,tourists,tourists_millions,share_pct"];
for (const [key, total] of sums) {
  const [y, name] = key.split("|");
  if (months.get(`${y}|All countries`) !== 12 || months.get(key) !== 12) continue;
  const all = sums.get(`${y}|All countries`);
  annual.push([y, name, Math.round(total), (total / 1e6).toFixed(3), (100 * total / all).toFixed(1)].join(","));
}
writeFileSync("data/annual.csv", annual.join("\n") + "\n");
console.log(`${keys.length} monthly rows, ${keys[0].split("|")[0]} to ${keys.at(-1).split("|")[0]}; ${annual.length - 1} annual rows`);
