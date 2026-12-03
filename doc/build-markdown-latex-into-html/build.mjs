import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import texmath from "markdown-it-texmath";
import katex from "katex";

const sourceDir = "../../math/src/";
const outputDir = "../../math/";

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
});

md.use(texmath, {
  engine: katex,
  delimiters: "dollars",
  katexOptions: {
    throwOnError: false,
    strict: "ignore"
  }
});

function convertDirectory(src, dest) {
  fs.mkdirSync(dest, { recursive: true });

  for (const entry of fs.readdirSync(src, {
    withFileTypes: true
  })) {
    const inputPath = path.join(src, entry.name);

    if (entry.isDirectory()) {
      convertDirectory(
        inputPath,
        path.join(dest, entry.name)
      );
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      const outputName = entry.name.replace(/\.md$/, ".html");
      const outputPath = path.join(dest, outputName);

      const content = fs.readFileSync(inputPath, "utf8");

      fs.mkdirSync(path.dirname(outputPath), {
        recursive: true
      });

      const __dirname = path.dirname(fileURLToPath(import.meta.url));
      const template = fs.readFileSync(path.join(__dirname, "template.html"), "utf8");
      // const html = md.render(content);
      // fs.writeFileSync(outputPath, html, "utf8");
      const body = md.render(content);
      const html = template
        .replaceAll("{{title}}", path.basename(outputPath, ".html"))
        .replaceAll("{{body}}", body);

      fs.writeFileSync(outputPath, html, "utf8");
      console.log(`${inputPath} -> ${outputPath}`);
    }
  }
}

convertDirectory(sourceDir, outputDir);

console.log("Markdown conversion complete!");
