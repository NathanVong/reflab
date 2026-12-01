// Bundle our three local ES modules into one downloadable workbook.
import { readFile, writeFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const modules = await Promise.all(
  ["model", "english", "app"].map((name) => read("docs/src/" + name + ".js")),
);
const js = modules
  .map((source) =>
    source.replace(/^import .*?;\n/gm, "").replace(/^export /gm, ""),
  )
  .join("\n");
const css = await read("docs/style.css");
const html = (await read("docs/index.html"))
  .replace(
    /<link\b[^>]*href="\.\/style\.css"[^>]*>/,
    () => "<style>" + css + "</style>",
  )
  .replace(
    /<script type="module" src="\.\/src\/app\.js"><\/script>/,
    () => '<script type="module">' + js + "</script>",
  );
await writeFile(new URL("RefLab.html", root), html);
