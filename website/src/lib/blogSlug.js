// Public URL slug for a blog post.
//
// A few blog records were saved before the dashboard sanitised slugs, so their
// stored slug contains "|" (e.g. "...-for-office-|-accurate-attendance-system").
// That produced URLs Google treated as duplicates. Every link, canonical and
// sitemap entry uses this clean form instead; the blog page maps it back to
// the stored record and 308s the old "|" URL here.
export function cleanBlogSlug(slug = "") {
  let s = String(slug);
  try {
    s = decodeURIComponent(s);
  } catch {
    // keep as-is if it isn't valid percent-encoding
  }
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
