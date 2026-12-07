"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChevronRight,
  Fingerprint,
  DoorOpen,
  MonitorSmartphone,
  Car,
  ScanSearch,
  Lock,
  Package,
} from "lucide-react";

import seoFriendlySlug from "@/lib/seoFriendlySlug";
import { useProductStore } from "@/store/useProductStore";
import SolutionsDropdown from "./SolutionsDropdown";

const CATEGORY_ICONS = {
  "TIME ATTENDANCE AND ACCESS CONTROL": Fingerprint,
  "ENTRANCE CONTROL": DoorOpen,
  "SOFTWARE AND APPLICATIONS": MonitorSmartphone,
  "PARKING AND TRAFFIC CONTROL": Car,
  "INSPECTION CONTROL": ScanSearch,
  "UL LISTED EM LOCKS": Lock,
  "ACCESSORIES": Package,
};

const toTitleCase = (str) =>
  (str || "").toLowerCase().replace(/w/g, (c) => c.toUpperCase());

export function HeaderNavigationMenu() {
  const { products, getFormatedProduct } = useProductStore();
  const [activeTab, setActiveTab] = useState(products[0]?.categoryName);

  const pathname = usePathname();

  useEffect(() => {
    getFormatedProduct();
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      setActiveTab(products[0].categoryName);
    }
  }, [products]);

  const getLinkClass = (href, isStartsWith = false) => {
    const isActive = isStartsWith
      ? pathname.startsWith(href)
      : pathname === href;
    return `hover:!bg-transparent !bg-transparent 
      ${isActive ? "text-primary" : "!text-black"} 
      data-[active=true]:!text-primary 
      hover:!text-primary focus:!text-primary 
      text-[18px] font-semibold flex items-center gap-1`;
  };

  const categoryOrder = [
    "TIME ATTENDANCE AND ACCESS CONTROL",
    "ENTRANCE CONTROL",
    "SOFTWARE AND APPLICATIONS",
    "PARKING AND TRAFFIC CONTROL",
    "INSPECTION CONTROL",
    "UL LISTED EM LOCKS",
    "ACCESSORIES",
  ];

  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList className="gap-4">
        {/* Home */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={getLinkClass("/")}>
            <Link href="/">Home</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* Products */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={getLinkClass("/products", true)}>
            <Link href="/products">Products</Link>
          </NavigationMenuTrigger>
          <NavigationMenuContent
            // forceMount
            className="!w-[96vw] 2xl:!w-[88vw] !-translate-x-[33%] 2xl:!translate-x-[-36%] z-50 !top-[45px] border border-gray-200 bg-gradient-to-br from-white via-white to-primary/5 rounded-b-xl !shadow-2xl p-3"
          >
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="flex flex-row w-full min-h-[300px] overflow-hidden space-x-6"
            >
              {/* Left Category List */}
              <div className="bg-[#f8f9fb] rounded-lg p-2">
                <TabsList className="flex flex-col space-y-2 border-r pr-2 shadow-none justify-start bg-transparent border-none">
                  {products
                    ?.sort((a, b) => {
                      const indexA = categoryOrder.indexOf(
                        a.categoryName?.toUpperCase()
                      );
                      const indexB = categoryOrder.indexOf(
                        b.categoryName?.toUpperCase()
                      );

                      // if category not found, send to bottom
                      const orderA =
                        indexA === -1 ? categoryOrder.length : indexA;
                      const orderB =
                        indexB === -1 ? categoryOrder.length : indexB;

                      return orderA - orderB;
                    })
                    .map((pro, index) => (
                      <TabsTrigger
                        key={index}
                        value={pro.categoryName}
                        onMouseEnter={() => setActiveTab(pro.categoryName)}
                        className={[
                          "group w-full min-w-[300px] text-left !shadow-none cursor-pointer",
                          "py-4 pl-3 pr-3 rounded-lg flex items-center justify-between gap-2 border-0 border-l-[3px] border-solid",
                          "text-[14px] font-medium uppercase transition-all duration-150",
                          activeTab === pro.categoryName
                            ? "!bg-primary/80 !text-white !border-transparent shadow-sm"
                            : "bg-transparent border-transparent text-gray-800 hover:text-primary",
                        ].join(" ")}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {(() => {
                            const Icon = CATEGORY_ICONS[pro.categoryName?.toUpperCase()] || Package;
                            return (
                              <Icon
                                className={`w-[18px] h-[18px] flex-shrink-0 ${
                                  activeTab === pro.categoryName ? "text-white" : "text-gray-500 group-hover:text-primary"
                                }`}
                              />
                            );
                          })()}
                          <span className="leading-tight">
                            {pro.categoryName}
                          </span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 flex-shrink-0 transition-opacity ${
                            activeTab === pro.categoryName ? "opacity-100 text-white" : "opacity-0"
                          }`}
                        />
                      </TabsTrigger>
                    ))}
                </TabsList>
              </div>

              {/* Right Subcategories + Products */}
              {products?.map((pro, productIndex) => (
                <TabsContent
                  key={productIndex}
                  value={pro.categoryName}
                  className="w-full overflow-y-auto max-h-[460px] !mr-0 pr-2"
                >
                  <ul
                    className={
                      pro.categoryName?.toUpperCase() === "ACCESSORIES"
                        ? "grid grid-cols-1 gap-y-5"
                        : "grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-x-6 gap-y-6"
                    }
                  >
                    {pro?.subCategories
                      ?.slice()
                      ?.sort((a, b) => b.products.length - a.products.length)
                      .map((subCat, catIndex) => (
                        <li key={catIndex}>
                          <span className="text-black font-semibold text-[16px] block mb-2">
                            {subCat.subCategoryName}
                          </span>

                          <div
                            className={
                              pro.categoryName?.toUpperCase() === "ACCESSORIES"
                                ? "grid grid-cols-3 xl:grid-cols-4 gap-x-4"
                                : ""
                            }
                          >
                          {subCat?.products.map((product, subCatIndex) => (
                            <Link
                              key={subCatIndex}
                              href={`/products/${seoFriendlySlug(
                                pro.categoryName
                              )}/${seoFriendlySlug(
                                subCat.subCategoryName
                              )}/${seoFriendlySlug(product.productName)}`}
                              className="flex items-center gap-2.5 text-[14px] text-gray-700 hover:text-primary hover:bg-primary/5 rounded-lg px-2 py-1.5 mb-1 transition-colors"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={product.productImage || "/images/placeholder.jpeg"}
                                alt={product.productName}
                                width={40}
                                height={40}
                                loading="lazy"
                                className="w-10 h-10 flex-shrink-0 rounded-md border border-gray-100 bg-white object-contain p-1"
                                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/images/placeholder.jpeg"; }}
                              />
                              <span className="leading-tight">{product.productName}</span>
                            </Link>
                          ))}
                          </div>
                        </li>
                      ))}
                  </ul>
                </TabsContent>
              ))}
            </Tabs>
          </NavigationMenuContent>
        </NavigationMenuItem>

        

        {/* Solutions (custom dropdown) */}
        <NavigationMenuList>
          <SolutionsDropdown getLinkClass={getLinkClass} />
        </NavigationMenuList>
        {/* Download */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={getLinkClass("/downloads")}>
            <Link href="/downloads">Downloads</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* About */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={getLinkClass("/about")}>
            <Link href="/about">About</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* Contact */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={getLinkClass("/contact")}>
            <Link href="/contact">Contact</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* ceo desk */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={getLinkClass("/ceo-desk")}>
            <Link href="/ceo-desk">CEO's Desk</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        {/* Blogs */}
        {/* <NavigationMenuItem>
          <NavigationMenuLink asChild className={getLinkClass("/blogs")}>
            <Link href="/blogs">Blogs</Link>
          </NavigationMenuLink>
        </NavigationMenuItem> */}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
