import path from "path";
import { scanFolder } from "@/lib/scanFolder";
import { SITE_URL as baseUrl, fetchProductTree } from "@/lib/productTree";
import { hreflangResolver } from "@/lib/hreflang";
import axiosInstance from "@/lib/axiosInstance";
import { cleanBlogSlug } from "@/lib/blogSlug";

// Refresh hourly so cross-site hreflang follows product changes on sister sites.
export const revalidate = 3600;

export default async function sitemap() {
  const categories = await fetchProductTree();

  // -------- STATIC PAGES --------
  const staticPages = [
    "",
    "about",
    "ai-face-t7hd",
    "biometric-attendance-access-control-system",
    "biometric-attendance-system-bio-1se-india",
    "blogs",
    "careers",
    "ceo-desk",
    "clients",
    "disclaimer",
    "e-waste",
    "entrance-control-systems-secure-intelligent-pedestrian",
    "faq",
    "partner",
    "contact",
    "products",
    "downloads",
    "solutions",
    "flap-barrier-gate",
  ];

  const staticUrls = staticPages.map((page) => ({
    url: `${baseUrl}/${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page === "" ? 1.0 : 0.8,
  }));

  // -------- SOLUTION SUB-PAGES --------
  const solutionSlugs = [
    "solutions/facility-membership-management/canteen-management-system",
    "solutions/facility-membership-management/gym-management-solution",
    "solutions/workforce-hr-solutions/cloud-attendance-payroll-software",
    "solutions/workforce-hr-solutions/geo-fencing-mobile-punch",
    "solutions/workforce-hr-solutions/field-staff-tracking-solution",
    "solutions/inspection-detection-solutions/advanced-x-ray-baggage-screening",
    "solutions/inspection-detection-solutions/dfmd-door-frame-metal-detectors",
    "solutions/inspection-detection-solutions/explosive-narcotics-detector",
    "solutions/inspection-detection-solutions/hand-held-metal-detector-tw-hh100",
    "solutions/inspection-detection-solutions/timescan-cargo-vehicle-inspection-system",
    "solutions/inspection-detection-solutions/under-vehicle-surveillance-system-uvss-tw3300",
    "solutions/inspection-detection-solutions/walk-through-metal-detector",
    "solutions/security-screening-solutions/access-control-system-terminals",
    "solutions/security-screening-solutions/advanced-x-ray-baggage-screening",
    "solutions/security-screening-solutions/dfmd-door-frame-metal-detectors",
    "solutions/security-screening-solutions/explosive-narcotics-detector",
    "solutions/security-screening-solutions/timescan-cargo-vehicle-inspection-system",
    "solutions/security-screening-solutions/under-vehicle-surveillance-system-uvss-tw3300",
    "solutions/visitor-access-management/crowd-management-solutions-turnstile-gates-flap-barriers",
    "solutions/visitor-access-management/what-is-a-visitor-management-system",
  ];

  const solutionUrls = solutionSlugs.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // -------- (guides) PAGES (Nested Folder Scan) --------
  const howItWorksDir = path.join(
    process.cwd(),
    "src",
    "app",
    "(public)",
    "(guides)"
  );
  const howItWorksUrls = scanFolder(howItWorksDir, baseUrl);

  // -------- PRODUCT URLs --------
  const categoryUrls = [];
  const subcategoryUrls = [];
  const productUrls = [];

  for (const category of categories) {
    const cat = category?.categorySlug;
    if (!cat) continue;

    categoryUrls.push({
      url: `${baseUrl}/products/${cat}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });

    for (const subCategory of category.subCategories || []) {
      const sub = subCategory?.subCategorySlug;
      if (!sub) continue;

      subcategoryUrls.push({
        url: `${baseUrl}/products/${cat}/${sub}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.85,
      });

      for (const product of subCategory.products || []) {
        const slug = product?.productSlug;
        if (!slug) continue;

        productUrls.push({
          url: `${baseUrl}/products/${cat}/${sub}/${slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }
  }

  // -------- FINAL RETURN --------
  const hreflang = await hreflangResolver(baseUrl);
  // -------- BLOG POSTS --------
  // A failed fetch drops blog URLs but never breaks the sitemap. Legacy slugs
  // with "|" are listed under their clean URL (see lib/blogSlug.js).
  let blogUrls = [];
  try {
    const res = await axiosInstance.get("/blog?status=published");
    blogUrls = (res.data?.blogs || [])
      .filter((b) => b?.slug && (b.status ? b.status === "published" : true))
      .map((b) => cleanBlogSlug(b.slug))
      .filter(Boolean)
      .map((slug) => ({
        url: `${baseUrl}/blogs/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      }));
  } catch (err) {
    console.error("sitemap: blog fetch failed", err?.message || err);
  }

  return [
    ...staticUrls,
    ...solutionUrls,
    ...howItWorksUrls,
    ...categoryUrls,
    ...subcategoryUrls,
    ...productUrls,
    ...blogUrls,
  ].map((entry) => {
    const alternates = hreflang(entry.url);
    return alternates ? { ...entry, alternates } : entry;
  });
}
