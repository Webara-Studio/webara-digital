import { cp, mkdir, readFile, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(repositoryRoot, "dist");
const publicRootFiles = [
  "index.html",
  "privacy.html",
  "terms.html",
  "styles.css",
  "robots.txt",
  "sitemap.xml",
  "web-design-ghana.html",
  "app-development-ghana.html",
  "website-cost-ghana.html",
];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const filename of publicRootFiles) {
  const source = path.join(repositoryRoot, filename);
  if (!(await stat(source)).isFile()) {
    throw new Error(`Required public file is missing: ${filename}`);
  }
  await cp(source, path.join(outputDirectory, filename));
}

const excludedFiles = [];
async function copyPublicAssets(relativeDirectory) {
  const sourceDirectory = path.join(repositoryRoot, relativeDirectory);
  const destinationDirectory = path.join(outputDirectory, relativeDirectory);
  await mkdir(destinationDirectory, { recursive: true });

  for (const entry of await readdir(sourceDirectory, { withFileTypes: true })) {
    const relativePath = path.posix.join(relativeDirectory, entry.name);
    const sourcePath = path.join(repositoryRoot, relativePath);
    const destinationPath = path.join(outputDirectory, relativePath);

    if (entry.isSymbolicLink()) {
      throw new Error(`Refusing to publish a symbolic link: ${relativePath}`);
    }

    if (entry.isDirectory()) {
      await copyPublicAssets(relativePath);
      continue;
    }

    if (!entry.isFile()) continue;
    if (entry.name.toLowerCase().endsWith(".pdf")) {
      excludedFiles.push(relativePath);
      continue;
    }

    await cp(sourcePath, destinationPath);
  }
}

await copyPublicAssets("assets");

const retainedSourcePdf = path.join(
  repositoryRoot,
  "assets",
  "webara-audit-valsk9training-sample.pdf"
);
if (!(await stat(retainedSourcePdf)).isFile()) {
  throw new Error("The source audit PDF must remain in GitHub; do not delete or alter it.");
}

const builtFiles = [];
async function collectBuiltFiles(directory, relativeDirectory = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relativePath = path.posix.join(relativeDirectory, entry.name);
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectBuiltFiles(absolutePath, relativePath);
    } else if (entry.isFile()) {
      builtFiles.push(relativePath);
    }
  }
}
await collectBuiltFiles(outputDirectory);
if (builtFiles.some((filename) => filename.toLowerCase().endsWith(".pdf"))) {
  throw new Error("PDF detected in public build output; refusing deployment.");
}

const seoPages = [
  "index.html",
  "web-design-ghana.html",
  "app-development-ghana.html",
  "website-cost-ghana.html",
];
for (const filename of seoPages) {
  const html = await readFile(path.join(outputDirectory, filename), "utf8");
  if (!html.includes('rel="canonical"') || !html.includes('property="og:image"') || !html.includes('type="application/ld+json"')) {
    throw new Error(`Required canonical, Open Graph image or JSON-LD is missing: ${filename}`);
  }
  if (/GHS\s*(?:20,000|2,500)\b/i.test(html)) {
    throw new Error(`Retired public pricing found in ${filename}`);
  }
}

const sitemap = await readFile(path.join(outputDirectory, "sitemap.xml"), "utf8");
for (const filename of seoPages.slice(1)) {
  if (!sitemap.includes(`https://websites.webarastudio.com/${filename}`)) {
    throw new Error(`Sitemap is missing ${filename}`);
  }
}

for (const relativePath of excludedFiles) {
  console.log(`Excluded from public build: ${relativePath}`);
}
console.log(`Built ${builtFiles.length} public files into dist/; PDFs excluded.`);
