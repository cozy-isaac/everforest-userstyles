// Checks the metadata of every userstyle and compiles it under every theme and checkbox setting.
import { existsSync, readFileSync } from "node:fs";
import postcss from "postcss";
import usercssMeta from "usercss-meta";
import {
  compile,
  compileVimium,
  hasVimium,
  inlineLib,
  lib,
  libUrl,
  readStyle,
  root,
  sites,
  themes,
} from "./shared.mjs";

const repo = "https://github.com/cozy-isaac/everforest-userstyles";
const palette = new Set(lib.match(/#[0-9a-f]{6}\b/g));
let failed = false;

async function run(name, check) {
  const problems = [];
  try {
    await check((ok, message) => ok || problems.push(message));
  } catch (error) {
    problems.push(`${error.message}${error.line ? ` (line ${error.line})` : ""}`);
  }
  failed ||= problems.length > 0;
  console.log(`${problems.length ? "FAIL" : "ok  "} ${name}`);
  for (const problem of new Set(problems)) console.log(`     ${problem}`);
}

for (const site of sites) {
  await run(site, async (expect) => {
    const source = readStyle(site);
    const { metadata: meta } = usercssMeta.parse(source);
    const path = `styles/${site}`;

    expect(
      meta.namespace === `github.com/cozy-isaac/everforest-userstyles/${path}`,
      "wrong @namespace",
    );
    expect(meta.homepageURL === `${repo}/tree/main/${path}`, "wrong @homepageURL");
    expect(meta.updateURL === `${repo}/raw/main/${path}/everforest.user.less`, "wrong @updateURL");
    expect(meta.supportURL === `${repo}/issues`, "wrong @supportURL");
    expect(meta.preprocessor === "less", "@preprocessor must be less");
    expect(meta.license === "MIT", "@license must be MIT");
    expect(source.split(`@import "${libUrl}";`).length === 2, "must import the library once");

    for (const [name, fallback] of [
      ["lightTheme", "light_medium"],
      ["darkTheme", "dark_medium"],
    ]) {
      const setting = meta.vars?.[name];
      const options = setting?.options?.map((option) => option.value).join();
      expect(options === themes.join(), `${name} must offer: ${themes.join(", ")}`);
      expect(setting?.default === fallback, `${name} must default to ${fallback}`);
    }

    const appearance = meta.vars?.appearance;
    const choices = appearance?.options?.map((option) => option.value).join();
    expect(choices === "auto,light,dark", "appearance must offer: auto, light, dark");
    expect(appearance?.default === "auto", "appearance must default to auto");
    expect(!/#everforest\(@(light|dark)Theme\)/.test(source), "use @whenLight and @whenDark");

    for (const hex of source.toLowerCase().match(/#[0-9a-f]{6}\b/g) ?? []) {
      expect(!palette.has(hex), `${hex} is an Everforest color; use its variable instead`);
    }

    const checkboxes = Object.values(meta.vars ?? {}).filter((v) => v.type === "checkbox");
    for (const theme of themes) {
      for (const on of ["0", "1"]) {
        const vars = { appearance: "auto", lightTheme: theme, darkTheme: theme };
        for (const { name } of checkboxes) vars[name] = on;
        const css = postcss.parse(await compile(inlineLib(source), vars));
        const outside = css.nodes.filter((n) => n.type !== "comment" && n.name !== "-moz-document");
        expect(outside.length === 0, "has CSS outside @-moz-document, which would hit every site");
        let count = 0;
        css.walkDecls((decl) => {
          count++;
          expect(!/@\{?[a-z]/i.test(decl.value), `unresolved variable in ${decl}`);
        });
        expect(count > 0, `compiles to nothing with ${theme}`);
      }
    }
  });
}

if (hasVimium)
  await run("vimium", async (expect) => {
    for (const theme of themes) {
      const name = `everforest-${theme.replace("_", "-")}.css`;
      const file = `${root}styles/vimium/css/${name}`;
      const current =
        existsSync(file) && readFileSync(file, "utf8") === (await compileVimium(theme));
      expect(current, `${name} is out of date; run npm run build`);
    }
  });

process.exitCode = failed ? 1 : 0;
