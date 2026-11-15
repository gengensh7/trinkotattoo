import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { DOMAIN_URL as origin } from "../src/lib/config.ts";
const { key } = JSON.parse(
  await fs.readFile(new URL("./indexnow-key.json", import.meta.url), "utf8"),
);
const endpoint = "https://api.indexnow.org/indexnow";

export function sitemapUrls(xml, origin) {
  return [
    ...new Set(
      [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)]
        .map((match) => {
          try {
            const url = new URL(match[1].trim().replaceAll("&amp;", "&"));
            if (
              url.origin !== origin ||
              url.hash ||
              url.search ||
              /\/index\.html$/.test(url.pathname)
            )
              return null;
            return url.href;
          } catch {
            return null;
          }
        })
        .filter(Boolean),
    ),
  ];
}
export function canonicalUrls(html) {
  return [...html.matchAll(/<link\b[^>]*>/gi)].flatMap(([tag]) => {
    const attrs = Object.fromEntries(
      [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(
        ([, name, double, single]) => [
          name.toLowerCase(),
          (double ?? single).replaceAll("&amp;", "&"),
        ],
      ),
    );
    return attrs.rel?.toLowerCase().split(/\s+/).includes("canonical") &&
      attrs.href
      ? [attrs.href]
      : [];
  });
}
function productionOrigin(origin) {
  const url = new URL(origin);
  return (
    url.protocol === "https:" &&
    !url.port &&
    !/^(localhost|127\.|0\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[|.*\.(?:local|test|invalid)$)/i.test(
      url.hostname,
    ) &&
    !/(^|[.-])(staging|stage|preview|dev|test)([.-]|$)|\.vercel\.app$/i.test(
      url.hostname,
    )
  );
}
export async function submitIndexNow({
  origin,
  env,
  checkOnly = false,
  fetcher = fetch,
  directory = ".release",
}) {
  if (env.VERCEL_ENV !== "production" || !productionOrigin(origin)) {
    console.log(
      "IndexNow: skipped (only the canonical production domain is eligible).",
    );
    return { status: "skipped" };
  }
  try {
    const get = async (path) => {
      const response = await fetcher(new URL(path, origin), {
        redirect: "manual",
        signal: AbortSignal.timeout(8000),
        headers: { "Cache-Control": "no-cache" },
      });
      if (response.status !== 200)
        throw new Error(`${path}: HTTP ${response.status}`);
      return response.text();
    };
    const localRelease = JSON.parse(
      await fs.readFile(`${directory}/.well-known/deployment.json`, "utf8"),
    );
    if (localRelease.origin !== origin)
      throw new Error("local release origin does not match configured domain");
    const remoteRelease = JSON.parse(await get("/.well-known/deployment.json"));
    if (remoteRelease.id !== localRelease.id || remoteRelease.origin !== origin)
      throw new Error(
        "this release is not published on the production domain yet; retry after deployment",
      );
    const verifiedKey = await get(`/${key}.txt`);
    const expectedKey = await fs.readFile(
      new URL(`../public/${key}.txt`, import.meta.url),
      "utf8",
    );
    if (expectedKey !== key || verifiedKey !== expectedKey)
      throw new Error("public key file does not match exactly");
    const urls = sitemapUrls(
      await fs.readFile(`${directory}/sitemap.xml`, "utf8"),
      origin,
    );
    const liveUrls = sitemapUrls(await get("/sitemap.xml"), origin);
    if (
      !urls.length ||
      urls.length !== liveUrls.length ||
      urls.some((url) => !liveUrls.includes(url))
    )
      throw new Error("public sitemap does not match this release");
    for (const url of urls) {
      const html = await get(url);
      const canonicals = canonicalUrls(html);
      // Next.js omits the root slash in metadata; URL.href restores it.
      if (canonicals.length !== 1 || new URL(canonicals[0]).href !== url)
        throw new Error(`${url}: canonical URL mismatch`);
    }
    if (checkOnly) {
      console.log(
        `IndexNow: key HTTP 200, release and ${urls.length} canonical URLs verified; check only, no submission.`,
      );
      return { status: "verified", urls };
    }
    const response = await fetcher(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(origin).hostname,
        key,
        keyLocation: `${origin}/${key}.txt`,
        urlList: urls,
      }),
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });
    if (![200, 202].includes(response.status))
      throw new Error(
        `API HTTP ${response.status}: ${(await response.text()).slice(0, 250)}`,
      );
    console.log(
      `IndexNow: HTTP ${response.status}, ${urls.length} URLs ${response.status === 202 ? "received; key validation pending" : "accepted"}.`,
    );
    return { status: "submitted", httpStatus: response.status, urls };
  } catch (error) {
    console.warn(
      `IndexNow: deferred without failing the build: ${error.message}`,
    );
    return { status: "deferred", reason: error.message };
  }
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await submitIndexNow({
    origin,
    env: process.env,
    checkOnly: process.argv.includes("--check"),
  });
}
