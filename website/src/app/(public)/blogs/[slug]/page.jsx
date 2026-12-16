import React from "react";
import { ArrowRight, Clock, Calendar, User } from "lucide-react";
import Link from "next/link";
import axiosInstance from "@/lib/axiosInstance";
import Image from "next/image";
import ProductCatCard from "@/features/singleProductByCat/components/ProductCatCard";
import { notFound, permanentRedirect } from "next/navigation";
import { cleanBlogSlug } from "@/lib/blogSlug";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.timewatchglobal.com";

// ---------- Server-side Data Fetch -----------
// Returns null only when the API says the blog doesn't exist (404). Any other
// failure throws, so a brief API outage shows an error instead of a "not
// found" page Google could index.
async function getBlog(slug) {
  try {
    const res = await axiosInstance.get(
      `/blog/slug/${encodeURIComponent(slug)}`,
      { headers: { "Cache-Control": "no-store" } }
    );
    return res.data.blog || null;
  } catch (err) {
    if (err?.response?.status === 404) return null;
    throw err;
  }
}

function decodeParam(slug) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

// Finds a blog by its stored slug, or by the clean form of a legacy slug
// that contains "|" (see lib/blogSlug.js).
async function findBlog(param) {
  const slug = decodeParam(param);
  const direct = await getBlog(slug);
  if (direct) return direct;

  const clean = cleanBlogSlug(slug);
  if (!clean) return null;
  const res = await axiosInstance.get(`/blog?status=published`, {
    headers: { "Cache-Control": "no-store" },
  });
  const match = (res.data?.blogs || []).find(
    (b) => b?.slug && cleanBlogSlug(b.slug) === clean
  );
  return match ? getBlog(match.slug) : null;
}

async function getLatestBlogs() {
  try {
    const res = await axiosInstance.get(`/blog?status=published`, {
      headers: { "Cache-Control": "no-store" },
    });
    return res.data.blogs;
  } catch (err) {
    return [];
  }
}

// ---------- SEO META (SSR) ----------
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await findBlog(slug);
  if (!blog) notFound();

  const description = blog.description || blog.summaryDescription || blog.title;

  return {
    title: `${blog.title} | TimeWatch`,
    description,
    alternates: {
      canonical: `${BASE_URL}/blogs/${cleanBlogSlug(blog.slug)}`,
    },
    openGraph: {
      title: blog.title,
      description,
      images: [{ url: blog.featuredImage }],
    },
  };
}

// ---------- PAGE COMPONENT ----------
const BlogPage = async ({ params }) => {
  const { slug } = await params;
  const blog = await findBlog(slug);
  if (!blog) notFound();

  // Legacy "|" URL (or any non-clean variant) -> one clean URL.
  const clean = cleanBlogSlug(blog.slug);
  if (decodeParam(slug) !== clean) permanentRedirect(`/blogs/${clean}`);

  const latestBlogs = await getLatestBlogs();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#d63438]/10 to-[#6d6f72]/10 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blogs"
            className="text-[#d63438] hover:text-[#b82c30] font-medium flex items-center mb-6"
          >
            <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
            Back to Blog
          </Link>

          <div className="mb-6 hidden md:block">
            <span className="bg-[#d63438] text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
              {blog.mainCategory}
            </span>
          </div>

          <h1 className="text-[25px] md:text-5xl font-bold text-[#6d6f72] mb-6 max-w-4xl">
            {blog.title}
          </h1>

          <div className="flex items-center text-gray-600 mb-8 text-sm md:text-lg">
            <User className="w-5 h-5 mr-2" />
            <span className="mr-4">Admin</span>

            <Calendar className="w-5 h-5 mr-2" />
            <span className="mr-4">
              {new Date(blog.createdAt).toLocaleDateString()}
            </span>

            <Clock className="w-5 h-5 mr-2" />
            <span>2 min read</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-x-10">
          {/* Content */}
          <div className="xl:col-span-9 blog-content-column">
            <div className="prose prose-lg max-w-none">
              {/* Featured Image */}
              <div className="w-full h-[200px] md:h-[400px] lg:h-[500px] relative mb-8 rounded-lg overflow-hidden">
                <Image
                  src={blog.featuredImage || `image-url`}
                  alt={blog.title || `Image title`}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Highlighted Title + Summary Section */}
              {blog.summaryTitle && (
                <div className="mb-8 p-6 bg-[#fff7f7] border-l-4 border-primary rounded-lg shadow-sm">
                  <h2 className="text-3xl font-bold text-gray-800 mb-3">
                    {blog.summaryTitle}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {blog.summaryDescription}
                  </p>
                </div>
              )}

              {/* Blog Content */}
              <div
                className="text-gray-700 leading-relaxed space-y-6 wrap-break-word"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </div>
          </div>

          {/* Sidebar Latest Posts */}
          <div className="xl:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-red-100 sticky top-28">
              <h3 className="text-xl font-bold text-[#6d6f72] mb-6">
                Latest Posts
              </h3>

              <div className="space-y-4">
                {latestBlogs?.slice(0, 4).map((item) => (
                  <Link
                    key={item._id}
                    href={`/blogs/${cleanBlogSlug(item.slug)}`}
                    className="flex gap-3 pb-4 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="w-16 h-16 relative flex-shrink-0 rounded-lg overflow-hidden">
                      <Image
                        src={item.featuredImage}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-medium text-[#6d6f72] text-sm leading-tight mb-1 hover:text-[#d63438] cursor-pointer">
                        {item.title}
                      </h4>

                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span>
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Product */}

        <div className="container mx-auto px-0">
          <h2 className="text-center mb-8 text-3xl lg:text-4xl font-extrabold text-secondary">
            Related Products
          </h2>
          {blog?.mainCategorySlug ? (
            <ProductCatCard categorySlug={blog.mainCategorySlug} />
          ) : (
            <p className="text-center text-gray-500">
              No related products available.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
