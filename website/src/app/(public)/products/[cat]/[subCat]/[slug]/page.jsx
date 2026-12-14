export const dynamic = "force-dynamic";

import { cache } from "react";
import ProductDetails from "@/components/ProductDetails";
import axiosInstance from "@/lib/axiosInstance";
import { notFound, permanentRedirect } from "next/navigation";

const BASE_URL = "https://www.timewatchglobal.com";

// One API call per request, shared by generateMetadata and the page. Returns
// null only for a real 404; other failures throw so a backend hiccup errors
// (and is retried) instead of serving a not-found page with the homepage canonical.
const getProduct = cache(async (slug) => {
  try {
    const res = await axiosInstance.get(`/product/slug/${slug}`);
    return res?.data?.product ?? null;
  } catch (err) {
    if (err?.response?.status === 404) return null;
    console.error("Product fetch error:", err?.response?.status || err.message);
    throw err;
  }
});

const isLive = (product) => product && product.status !== "draft";

export async function generateMetadata({ params }) {
  const { cat, subCat, slug } = await params;
  const product = await getProduct(slug);
  if (!isLive(product)) {
    return { alternates: { canonical: `${BASE_URL}/products/${cat}/${subCat}/${slug}` } };
  }

  // Canonical follows the product's real category, not whatever cat/subCat the
  // URL used: the page looks products up by slug alone.
  const canonicalUrl = `${BASE_URL}/products/${product.categorySlug}/${product.subCategorySlug}/${slug}`;

  return {
    title: `${product.productName} | TimeWatch`,
    description: product.description || product.shortDesc || product.productName,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: product.productName,
      description: product.description || product.shortDesc,
      url: canonicalUrl,
      images: product.productImage,
    },
  };
}

export default async function ProductDetailsPage({ params }) {
  const { cat, subCat, slug } = await params;
  const product = await getProduct(slug);

  if (!isLive(product)) {
    return notFound();
  }

  // Any cat/subCat in the URL matches as long as the slug is valid; send
  // mismatched combinations to the one real path instead of duplicating it.
  if (cat !== product.categorySlug || subCat !== product.subCategorySlug) {
    permanentRedirect(`/products/${product.categorySlug}/${product.subCategorySlug}/${slug}`);
  }

  return <ProductDetails product={product} />;
}
