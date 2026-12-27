import fs from "node:fs";
import JSZip from "jszip";
import { join } from "node:path";
import assert from "node:assert/strict";
const bank = JSON.parse(fs.readFileSync("src/bank.json"));
const routes = [
  "/",
  "/about",
  "/roadmap",
  "/learn",
  "/interview",
  "/challenges",
  "/projects",
  "/games",
  "/quiz",
  "/resources",
  "/playground",
  "/cheatsheets",
  "/study-plan",
  ...new Set(bank.map((b) => "/learn/" + b.group)),
  ...bank.map((b) => "/learn/" + b.group + "/" + b.id),
  ...Array.from({ length: 100 }, (_, i) => "/challenges/" + (i + 1)),
  ...Array.from({ length: 30 }, (_, i) => "/projects/" + (i + 1)),
];
const address = process.env.SITE_URL || process.env.URL;
if (
  address &&
  address.startsWith("https://") &&
  !process.argv.includes("--zip")
) {
  const origin = new URL(address).origin;
  fs.writeFileSync(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      routes
        .map((url) => "<url><loc>" + origin + url + "</loc></url>")
        .join("\n") +
      "\n</urlset>",
  );
  fs.appendFileSync(
    "dist/robots.txt",
    "\nSitemap: " + origin + "/sitemap.xml\n",
  );
}
if (process.argv.includes("--zip")) {
  function add(z, root, name) {
    const file = join(root, name),
      stat = fs.statSync(file);
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(file)) add(z, root, join(name, entry));
    } else z.file(name.replaceAll("\\", "/"), fs.readFileSync(file));
  }
  for (const [name, base, entries] of [
    ["Netlify", "dist", fs.readdirSync("dist")],
    [
      "Source",
      ".",
      [
        "src",
        "content",
        "scripts",
        "public",
        "index.html",
        "netlify.toml",
        "tsconfig.json",
        "vite.config.ts",
        "package.json",
        "package-lock.json",
        "README.md",
        ".gitignore",
      ],
    ],
  ]) {
    const zip = new JSZip();
    for (const file of entries) add(zip, base, file);
    const bytes = await zip.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
    });
    const check = await JSZip.loadAsync(bytes, { checkCRC32: true });
    assert(
      check.file("index.html") &&
        check.file(base === "dist" ? "_redirects" : "content/original.txt"),
    );
    fs.writeFileSync("StackPath-" + name + ".zip", bytes);
    console.log(
      name,
      Object.keys(check.files).length,
      "entries",
      bytes.length,
      "bytes",
    );
  }
}
