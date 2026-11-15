import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { DOMAIN_URL as origin } from "../src/lib/config.ts";
import sitemap from "../src/app/sitemap.ts";

// A reproducible identity of the locked source release, not timestamps or .next internals.
export async function createRelease(directory = ".release") {
  const hash = createHash("sha256").update(origin);
  // Generated public assets must not feed back into their own release identity.
  const generated = new Set([
    path.join("public", ".well-known", "deployment.json"),
    path.join("public", "llms.txt"),
  ]);
  async function include(file) {
    if (generated.has(file)) return;
    const stat = await fs.stat(file);
    if (stat.isDirectory()) {
      for (const name of (await fs.readdir(file)).sort())
        await include(path.join(file, name));
    } else {
      hash.update(file + "\0");
      hash.update(await fs.readFile(file));
      hash.update("\0");
    }
  }
  for (const entry of [
    "src",
    "messages",
    "public",
    "scripts",
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "next.config.ts",
    "postcss.config.mjs",
    "tsconfig.json",
    "components.json",
  ])
    await include(entry);
  const manifest = { id: hash.digest("hex"), origin };
  await fs.mkdir(path.join(directory, ".well-known"), { recursive: true });
  await fs.mkdir("public/.well-known", { recursive: true });
  const manifestJson = JSON.stringify(manifest) + "\n";
  await fs.writeFile(
    path.join(directory, ".well-known/deployment.json"),
    manifestJson,
  );
  await fs.writeFile("public/.well-known/deployment.json", manifestJson);
  const llmsTemplate = await fs.readFile(
    new URL("./templates/llms.txt", import.meta.url),
    "utf8",
  );
  await fs.writeFile(
    "public/llms.txt",
    llmsTemplate.replaceAll("__SITE_ORIGIN__", origin),
  );
  await fs.writeFile(
    path.join(directory, "sitemap.xml"),
    sitemapXml(),
  );
  return manifest;
}

// Local snapshot for the post-deploy IndexNow comparison.
function sitemapXml() {
  const urls = sitemap().map(({ url, lastModified, changeFrequency, priority }) => {
    const modified = lastModified instanceof Date
      ? lastModified.toISOString()
      : lastModified;
    return [
      "  <url>",
      `    <loc>${url}</loc>`,
      modified && `    <lastmod>${modified}</lastmod>`,
      changeFrequency && `    <changefreq>${changeFrequency}</changefreq>`,
      priority !== undefined && `    <priority>${priority}</priority>`,
      "  </url>",
    ].filter(Boolean).join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}
