import { readFile, mkdir, writeFile } from "node:fs/promises";
import { Script } from "node:vm";
import { assemble } from "./src/assemble.js";

const text = path => readFile(path, "utf8");
const asset = async (path, type) => "data:" + type + ";base64," + await readFile(path, "base64");
const { script, data, embedFont } = await assemble(text, asset);
new Script(script);
let html = (await text("index.html")).replace(/<script id="local-help">[\s\S]*?<\/script>/, "");
for (const [link, path] of html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)) {
  const css = embedFont(await text(path));
  html = html.replace(link, () => "<style>" + css + "</style>");
}
html = html.replace('type="application/json"></script>', () => 'type="application/json">' + data + '</script>')
  .replace('<script type="module" src="src/start.js"></script>', () => '<script>' + script + '</script>');
await mkdir("dist", {recursive: true});
await writeFile("dist/index.html", html);
console.log("Built standalone dist/index.html");
