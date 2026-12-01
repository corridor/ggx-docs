import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Excalidraw SVG exports embed the whole editable scene in <metadata> so the file can be reopened
// in Excalidraw. Browsers never use it, and it is most of the file (1.5 MB of the 2.7 MB network
// diagram). Keep it in src/ for editing; strip it from the built copies served to readers.
export function stripExcalidrawScene() {
  return {
    name: "ggx-strip-excalidraw-scene",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const assets = path.join(fileURLToPath(dir), "_astro");
        const files = await readdir(assets).catch(() => []);
        let saved = 0;

        for (const file of files) {
          if (!file.includes(".excalidraw.") || !file.endsWith(".svg")) continue;
          const filePath = path.join(assets, file);
          const svg = await readFile(filePath, "utf8");
          const stripped = svg.replace(/<metadata>[\s\S]*?<\/metadata>/g, "");
          if (stripped.length === svg.length) continue;
          await writeFile(filePath, stripped);
          saved += svg.length - stripped.length;
        }

        if (saved) logger.info(`Stripped ${Math.round(saved / 1024)} KB of Excalidraw scene data`);
      },
    },
  };
}
