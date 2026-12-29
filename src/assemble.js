// Both the browser and the offline builder need a self-contained source
// snapshot because client tours are downloaded as standalone HTML files.
export async function assemble(readText, readAsset) {
  const [order, demo, notices, font, covers, wasm] = await Promise.all([
    readText("src/order.json").then(JSON.parse),
    readText("data/demo.json").then(JSON.parse),
    readText("THIRD_PARTY_NOTICES.txt"),
    readAsset("assets/manrope.woff2", "font/woff2"),
    Promise.all(["palm", "aria", "neem", "lakeside"].map(name =>
      readAsset("assets/covers/" + name + ".webp", "image/webp"))),
    readAsset("assets/renderer.wasm", "application/wasm")
  ]);

  async function embedImages(value) {
    if (!value || typeof value !== "object") return;
    await Promise.all(Object.entries(value).map(async ([key, item]) => {
      if (typeof item === "string" && /^assets\/[\w/-]+\.(jpg|png)$/.test(item)) {
        value[key] = await readAsset(item, item.endsWith(".jpg") ? "image/jpeg" : "image/png");
      } else await embedImages(item);
    }));
  }

  const [parts] = await Promise.all([
    Promise.all(order.map(name => readText("src/" + name + ".js"))),
    embedImages(demo)
  ]);
  // The legacy renderer and UI share one private lexical scope.
  const source = parts.join("\n")
    .replace("SUNROOM_COVERS", () => JSON.stringify(covers))
    .replace("SUNROOM_WASM", () => JSON.stringify(wasm.split(",")[1]));
  const script = "/*\n" + notices + "*/\n(() => {\n" + source + "\n})();";
  const data = JSON.stringify(demo).replaceAll("<", "\\u003c");
  const embedFont = css => css.replace("../assets/manrope.woff2", () => font);
  return { script, data, embedFont };
}
