// Reports when the Everforest palette or a site's color variables change upstream.
// upstream/<site>.json lists where a site defines its variables and which ones we know about.
// Sites without color variables of their own don't need a file.
// After updating a style, accept the new variables with:
//   npm run check:upstream -- --update
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { lib, readStyle, root, sites } from "./shared.mjs";

const paletteUrl =
  "https://raw.githubusercontent.com/sainnhe/everforest/master/autoload/everforest.vim";
const update = process.argv.includes("--update");
let changed = false;

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response.text();
}

function report(name, lines, summary = "no changes") {
  changed ||= lines.length > 0;
  console.log(`${lines.length ? "CHANGED" : "ok     "} ${name}: ${lines.length || summary}`);
  for (const line of lines) console.log(`        ${line}`);
}

/** Reads the palette out of Everforest's Vim source: dark then light, for each contrast. */
function parsePalette(vim) {
  const start = vim.indexOf("everforest#get_palette(");
  const body = vim.slice(start, vim.indexOf("endfunction", start));
  const groups = [];
  let group;
  for (const [, name, hex] of body.matchAll(/'(\w+)':\s*\['(#\w{6})'/g)) {
    if (!group || name in group || (name === "fg" && "bg0" in group)) groups.push((group = {}));
    group[name] = hex.toLowerCase();
  }
  const order = ["hard", "medium", "soft"].flatMap((c) => [`dark_${c}`, `light_${c}`]);
  if (groups.length !== 8) throw new Error("Everforest's palette file has a new layout");
  const [dark, light] = groups.slice(6);
  return Object.fromEntries(
    order.map((theme, i) => [
      theme,
      { ...groups[i], ...(theme.startsWith("dark") ? dark : light) },
    ]),
  );
}

async function checkPalette() {
  const upstream = parsePalette(await download(paletteUrl));
  const lines = [];
  for (const [theme, colors] of Object.entries(upstream)) {
    const block = lib.match(new RegExp(`@${theme}: \\{([^}]*)\\}`))[1];
    const ours = Object.fromEntries(
      [...block.matchAll(/@(\w+): (#\w+);/g)].map(([, name, hex]) => [name, hex]),
    );
    for (const name of new Set([...Object.keys(colors), ...Object.keys(ours)])) {
      if (ours[name] !== colors[name]) {
        lines.push(
          `${theme} ${name}: ours ${ours[name] ?? "none"}, upstream ${colors[name] ?? "none"}`,
        );
      }
    }
  }
  report("palette", lines);
}

async function checkSite(site) {
  const file = `${root}upstream/${site}.json`;
  const { sources, variables: known } = JSON.parse(readFileSync(file, "utf8"));
  const text = (await Promise.all(sources.map(download))).join("\n");
  const found = [...new Set([...text.matchAll(/(--[a-z][\w-]*)\s*:/g)].map((m) => m[1]))].sort();
  if (!found.length) throw new Error("found no variables, so the files have probably moved");
  if (update) {
    writeFileSync(file, `${JSON.stringify({ sources, variables: found }, null, 2)}\n`);
  }

  const lines = [
    ...found.filter((name) => !known.includes(name)).map((name) => `added ${name}`),
    ...known.filter((name) => !found.includes(name)).map((name) => `removed ${name}`),
  ];

  const style = readStyle(site);
  const covered = found.filter((name) => new RegExp(`${name}\\s*:`).test(style)).length;
  report(site, lines, `no changes (style sets ${covered} of ${found.length})`);
}

for (const [name, check] of [
  ["palette", checkPalette],
  ...sites
    .filter((site) => existsSync(`${root}upstream/${site}.json`))
    .map((site) => [site, () => checkSite(site)]),
]) {
  try {
    await check();
  } catch (error) {
    changed = true;
    console.log(`ERROR   ${name}: ${error.message}`);
  }
}
process.exitCode = changed ? 1 : 0;
