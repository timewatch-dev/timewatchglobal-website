// Cross-site hreflang for sitemap.xml. A page gets alternates only for the
// sister sites whose own sitemap lists the same path, so we never point
// Google at a URL that doesn't exist there.
const SITES = [
  { lang: "en-SA", origin: "https://www.timewatcharabia.com" },
  { lang: "en-AE", origin: "https://www.timewatchuae.com" },
  { lang: "en-IN", origin: "https://www.timewatchindia.com" },
  { lang: "x-default", origin: "https://www.timewatchglobal.com" },
];

const normalise = (p) => p.replace(/\/+$/, "") || "/";

async function fetchXml(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}

async function sitemapPaths(origin) {
  try {
    let xml = await fetchXml(`${origin}/sitemap.xml`);
    const locs = (s) => [...s.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
    if (xml.includes("<sitemapindex")) {
      xml = (await Promise.all(locs(xml).map(fetchXml))).join("\n");
    }
    const paths = new Set();
    for (const loc of locs(xml)) {
      try {
        paths.add(normalise(new URL(loc).pathname));
      } catch {}
    }
    return paths;
  } catch (err) {
    console.error("hreflang: skipping", origin, err?.message || err);
    return null;
  }
}

// Returns (url) => { languages } | undefined, for use as a sitemap entry's `alternates`.
export async function hreflangResolver(selfOrigin) {
  const self = SITES.find((s) => s.origin === selfOrigin);
  const others = SITES.filter((s) => s.origin !== selfOrigin);
  const sets = await Promise.all(others.map((s) => sitemapPaths(s.origin)));

  return (url) => {
    const path = normalise(new URL(url).pathname);
    const languages = {};
    others.forEach((s, i) => {
      if (sets[i]?.has(path)) languages[s.lang] = s.origin + (path === "/" ? "/" : path);
    });
    if (!Object.keys(languages).length) return undefined;
    languages[self.lang] = url;
    return { languages };
  };
}
