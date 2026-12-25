import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import less from "less";

export const root = fileURLToPath(new URL("..", import.meta.url));
export const libUrl =
  "https://raw.githubusercontent.com/cozy-isaac/everforest-userstyles/main/lib/v1.less";
export const lib = readFileSync(`${root}lib/v1.less`, "utf8");
export const themes = [...lib.matchAll(/^ {2}@((?:light|dark)_\w+): \{/gm)].map((m) => m[1]);

/** Every site that has a Stylus userstyle. Vimium is built separately. */
export const sites = readdirSync(`${root}styles`)
  .filter((site) => site !== "vimium")
  .sort();

export const hasVimium = existsSync(`${root}styles/vimium`);

export const readStyle = (site) =>
  readFileSync(`${root}styles/${site}/everforest.user.less`, "utf8");

/** Replaces the hosted library import with the local copy, so nothing needs to be pushed to test it. */
export const inlineLib = (source) => source.replace(`@import "${libUrl}";`, () => lib);

/** Compiles with the same Less settings Stylus uses. */
export async function compile(source, vars = {}, options = {}) {
  const modifyVars = Object.fromEntries(Object.entries(vars).map(([k, v]) => [`@${k}`, v]));
  return (await less.render(source, { math: "parens-division", modifyVars, ...options })).css;
}

const title = (theme) => theme.replace(/(^|_)(\w)/g, (_, gap, c) => (gap && " ") + c.toUpperCase());

export async function compileVimium(theme) {
  const filename = `${root}styles/vimium/everforest.less`;
  // Vimium has no settings, but the library expects the ones userstyles have.
  const vars = { theme, appearance: "auto", lightTheme: theme, darkTheme: theme };
  const css = await compile(readFileSync(filename, "utf8"), vars, { filename });
  const rules = css.slice(css.indexOf(":root"));
  return `/* Everforest ${title(theme)} for Vimium. Generated file: edit ../everforest.less instead. */\n\n${rules}`;
}
