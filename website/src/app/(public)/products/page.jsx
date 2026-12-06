import React from "react";
import Link from "next/link";
import { fetchProductTree } from "@/lib/productTree";

export const metadata = {
  title:
    "Products | Biometric Attendance, Turnstiles, Flap Barriers & Security Systems | TimeWatch",
  description:
    "Browse TimeWatch products: face recognition terminals, biometric attendance, turnstiles, flap and swing barriers, baggage scanners, door frame metal detectors, and parking systems.",
  alternates: { canonical: "https://www.timewatchglobal.com/products" },
  openGraph: {
    title:
      "Products | Biometric Attendance, Turnstiles, Flap Barriers & Security Systems | TimeWatch",
    description:
      "Browse TimeWatch products: face recognition terminals, biometric attendance, turnstiles, flap and swing barriers, baggage scanners, door frame metal detectors, and parking systems.",
    url: "https://www.timewatchglobal.com/products",
    siteName: "TimeWatch",
    locale: "en_GB",
    type: "website",
  },
};

export default async function ProductsPage() {
  const categories = await fetchProductTree();

  return (
    <div>
      {/* Page header */}
      <header className="bg-gray-950 py-14 text-white md:py-20">
        <div className="container max-w-7xl px-4">
          <div className="mb-4 flex items-center space-x-2">
            <span className="h-0.5 w-5 bg-[#d63438]"></span>
            <span className="font-semibold text-[#ff6b6f]">Our Range</span>
          </div>
          <h1 className="mb-4 max-w-3xl text-3xl font-bold md:text-5xl">
            Products
          </h1>
          <p className="max-w-2xl text-gray-300 text-lg">
            Time attendance terminals, access control systems, entrance control
            gates, inspection equipment, and parking solutions for businesses
            worldwide.
          </p>
        </div>
      </header>

      {/* Category grid */}
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="container max-w-7xl px-4">
          {categories.length > 0 ? (
            <div className="space-y-16">
              {categories.map((category) => {
                const cat = category?.categorySlug;
                if (!cat) return null;
                return (
                  <section key={cat}>
                    <div className="mb-6 flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-[#6d6f72]">
                        {category.categoryName}
                      </h2>
                      <Link
                        href={`/products/${cat}`}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        View all
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {(category.subCategories || []).map((sub) => {
                        const subSlug = sub?.subCategorySlug;
                        if (!subSlug) return null;
                        return (
                          <Link
                            key={subSlug}
                            href={`/products/${cat}/${subSlug}`}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                          >
                            <div className="flex flex-1 flex-col p-5">
                              <h3 className="text-base font-semibold text-[#6d6f72] group-hover:text-primary transition-colors">
                                {sub.subCategoryName}
                              </h3>
                              {sub.products?.length > 0 && (
                                <p className="mt-1 text-sm text-gray-500">
                                  {sub.products.length}{" "}
                                  {sub.products.length === 1
                                    ? "product"
                                    : "products"}
                                </p>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-16">
              Products loading. Please try again shortly.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
