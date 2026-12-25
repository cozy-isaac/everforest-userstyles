// Creates self-contained userstyles in dist/ for testing unpushed changes, plus the Vimium CSS files.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { compileVimium, hasVimium, inlineLib, readStyle, root, sites, themes } from "./shared.mjs";

rmSync(`${root}dist`, { recursive: true, force: true });
mkdirSync(`${root}dist`);
for (const site of sites) {
  writeFileSync(`${root}dist/${site}.user.less`, inlineLib(readStyle(site)));
}
console.log(`Test copies in dist/: ${sites.join(", ")}`);

if (hasVimium) {
  mkdirSync(`${root}styles/vimium/css`, { recursive: true });
  for (const theme of themes) {
    const file = `${root}styles/vimium/css/everforest-${theme.replace("_", "-")}.css`;
    writeFileSync(file, await compileVimium(theme));
  }
  console.log("Updated styles/vimium/css/");
}
