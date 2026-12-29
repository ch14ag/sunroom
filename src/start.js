import { assemble } from "./assemble.js";

async function response(path) {
  const result = await fetch(path);
  if (!result.ok) throw new Error(path + " returned " + result.status);
  return result;
}

async function asset(path, type) {
  const bytes = await (await response(path)).arrayBuffer();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(new Blob([bytes], { type }));
  });
}

try {
  const text = async path => (await response(path)).text();
  const { script, data, embedFont } = await assemble(text, asset);
  // Inline styles before initialization so the export snapshot has no URLs
  // pointing back to this host, even when opened from a different machine.
  await Promise.all([...document.querySelectorAll('link[rel="stylesheet"]')].map(async link => {
    const style = document.createElement("style");
    style.textContent = embedFont(await text(link.href));
    link.replaceWith(style);
  }));
  document.getElementById("data").textContent = data;
  const app = document.createElement("script");
  app.textContent = script;
  document.querySelector('script[src="src/start.js"]').replaceWith(app);
} catch (error) {
  document.getElementById("loading").textContent = "Sunroom could not load. " + error.message;
  console.error(error);
}
