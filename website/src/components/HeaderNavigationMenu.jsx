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
  ArrowRight,
} from "lucide-react";

import Image from "next/image";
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
  str
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const PH = "/images/placeholder.jpeg";
/* Mock images are placeholders — real API returns productImage field */

const MOCK_PRODUCTS = [
  {
    categoryName: "TIME ATTENDANCE AND ACCESS CONTROL",
    subCategories: [
      { subCategoryName: "Biometric Devices", products: [{ productName: "TrueFace Series", image: "/images/sliders/home/trueface-products.png" }, { productName: "FingerPrint Reader", image: PH }, { productName: "Face Recognition Terminal", image: PH }] },
      { subCategoryName: "Card Readers", products: [{ productName: "RFID Card Reader", image: PH }, { productName: "Smart Card Terminal", image: PH }] },
      { subCategoryName: "HRM Software", products: [{ productName: "TimeWatch HRM", image: PH }, { productName: "Attendance Manager", image: PH }] },
    ],
  },
  {
    categoryName: "ENTRANCE CONTROL",
    subCategories: [
      { subCategoryName: "Turnstile Gates", products: [{ productName: "Waist-High Turnstile", image: PH }, { productName: "Full-Height Turnstile", image: PH }] },
      { subCategoryName: "Flap Barriers", products: [{ productName: "Flap Barrier Gate", image: PH }, { productName: "Optical Turnstile", image: PH }] },
      { subCategoryName: "Boom Barriers", products: [{ productName: "Automatic Boom Barrier", image: PH }, { productName: "Road Blocker", image: PH }] },
    ],
  },
  {
    categoryName: "SOFTWARE AND APPLICATIONS",
    subCategories: [
      { subCategoryName: "Attendance Software", products: [{ productName: "TimeWatch Cloud", image: PH }, { productName: "Mobile Attendance App", image: PH }] },
      { subCategoryName: "Access Control", products: [{ productName: "Access Manager Pro", image: PH }] },
    ],
  },
  {
    categoryName: "PARKING AND TRAFFIC CONTROL",
    subCategories: [
      { subCategoryName: "ANPR Cameras", products: [{ productName: "ANPR Camera LPR", image: PH }, { productName: "Traffic Camera", image: PH }] },
      { subCategoryName: "Parking Systems", products: [{ productName: "Parking Management System", image: PH }, { productName: "Vehicle Counter", image: PH }] },
    ],
  },
  {
    categoryName: "INSPECTION CONTROL",
    subCategories: [
      { subCategoryName: "X-Ray Scanners", products: [{ productName: "AI Baggage Scanner", image: "/images/sliders/home/baggage.png" }, { productName: "Parcel X-Ray", image: PH }] },
      { subCategoryName: "Metal Detectors", products: [{ productName: "Door Frame Metal Detector", image: PH }, { productName: "Hand-Held Detector", image: PH }] },
      { subCategoryName: "UVSS", products: [{ productName: "Under Vehicle Scanner", image: PH }] },
    ],
  },
  {
    categoryName: "UL LISTED EM LOCKS",
    subCategories: [
      { subCategoryName: "Electromagnetic Locks", products: [{ productName: "EM Lock 600 lbs", image: PH }, { productName: "EM Lock 1200 lbs", image: PH }] },
    ],
  },
  {
    categoryName: "ACCESSORIES",
    subCategories: [
      { subCategoryName: "Mounting Hardware", products: [{ productName: "L-Bracket", image: PH }, { productName: "Z-Bracket", image: PH }] },
      { subCategoryName: "Power Supplies", products: [{ productName: "12V Power Supply", image: PH }, { productName: "UPS Backup", image: PH }] },
    ],
  },
];

export function HeaderNavigationMenu() {
  const { products, getFormatedProduct } = useProductStore();

  const categoryOrder = [
    "TIME ATTENDANCE AND ACCESS CONTROL",
    "ENTRANCE CONTROL",
    "SOFTWARE AND APPLICATIONS",
    "PARKING AND TRAFFIC CONTROL",
    "INSPECTION CONTROL",
    "UL LISTED EM LOCKS",
    "ACCESSORIES",
  ];

  const sourceProducts = products.length > 0 ? products : MOCK_PRODUCTS;

  const sortedProducts = [...sourceProducts].sort((a, b) => {
    const idxA = categoryOrder.indexOf(a.categoryName?.toUpperCase());
    const idxB = categoryOrder.indexOf(b.categoryName?.toUpperCase());
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  const [activeTab, setActiveTab] = useState(
    sortedProducts[0]?.categoryName ?? MOCK_PRODUCTS[0].categoryName
  );

  const pathname = usePathname();

  useEffect(() => {
    getFormatedProduct();
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      setActiveTab(
        [...products].sort((a, b) => {
          const idxA = categoryOrder.indexOf(a.categoryName?.toUpperCase());
          const idxB = categoryOrder.indexOf(b.categoryName?.toUpperCase());
          return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
        })[0]?.categoryName
      );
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

          <NavigationMenuContent className="!w-[94vw] 2xl:!w-[78vw] !-translate-x-[33%] 2xl:!translate-x-[-36%] z-50 !top-[45px] !p-0 !border-0 !shadow-none">
            <div className="bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden">
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="flex flex-row w-full"
              >
                {/* Left — Category sidebar */}
                <div className="bg-[#f8f9fb] border-r border-gray-100 flex-shrink-0 flex flex-col" style={{ minWidth: 252 }}>
                  <div className="px-4 pt-4 pb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      Product Categories
                    </span>
                  </div>
                  <TabsList className="flex flex-col px-2 pb-2 gap-0.5 bg-transparent border-none shadow-none justify-start flex-1">
                    {sortedProducts.map((pro, index) => {
                      const Icon = CATEGORY_ICONS[pro.categoryName?.toUpperCase()] || Package;
                      const isActive = activeTab === pro.categoryName;
                      return (
                        <TabsTrigger
                          key={index}
                          value={pro.categoryName}
                          onMouseEnter={() => setActiveTab(pro.categoryName)}
                          className={[
                            "w-full text-left !shadow-none cursor-pointer",
                            "py-2.5 pl-3 pr-2.5 rounded-lg",
                            "flex items-center justify-between gap-2",
                            "text-[12.5px] font-medium transition-all duration-150",
                            isActive
                              ? "bg-white shadow-sm border-l-[3px] border-gray-800 text-gray-900"
                              : "border-l-[3px] border-transparent text-gray-500 hover:bg-white/70 hover:text-gray-800",
                          ].join(" ")}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon
                              className={`w-4 h-4 flex-shrink-0 ${
                                isActive ? "text-gray-700" : "text-gray-400"
                              }`}
                            />
                            <span className="leading-tight truncate">
                              {toTitleCase(pro.categoryName)}
                            </span>
                          </div>
                          <ChevronRight
                            className={`w-3.5 h-3.5 flex-shrink-0 transition-opacity ${
                              isActive ? "opacity-100 text-gray-500" : "opacity-0"
                            }`}
                          />
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>

                  {/* Sidebar footer */}
                  <div className="px-4 py-3 border-t border-gray-100 mt-auto">
                    <Link
                      href="/products"
                      className="flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:underline"
                    >
                      Browse all products
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                {/* Right — Products panel */}
                <div className="flex-1 overflow-hidden flex flex-col">
                  {sortedProducts.map((pro, productIndex) => {
                    const Icon = CATEGORY_ICONS[pro.categoryName?.toUpperCase()] || Package;
                    const totalProducts = pro?.subCategories?.reduce(
                      (n, s) => n + (s.products?.length || 0), 0
                    ) ?? 0;
                    return (
                      <TabsContent
                        key={productIndex}
                        value={pro.categoryName}
                        className="flex-1 m-0 data-[state=inactive]:hidden flex flex-col"
                      >
                        {/* Panel header */}
                        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <p className="text-[13px] font-bold text-gray-900 leading-tight">
                                {toTitleCase(pro.categoryName)}
                              </p>
                              <p className="text-[11px] text-gray-400 leading-tight mt-0.5">
                                {totalProducts} product{totalProducts !== 1 ? "s" : ""} across {pro.subCategories?.length ?? 0} subcategor{(pro.subCategories?.length ?? 0) !== 1 ? "ies" : "y"}
                              </p>
                            </div>
                          </div>
                          <Link
                            href={`/products/${seoFriendlySlug(pro.categoryName)}`}
                            className="flex items-center gap-1 text-[12px] font-semibold text-primary hover:underline flex-shrink-0"
                          >
                            View all
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        {/* Subcategories grid */}
                        <div className="overflow-y-auto max-h-[340px] p-6">
                          <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                            {pro?.subCategories
                              ?.slice()
                              ?.sort((a, b) => b.products.length - a.products.length)
                              .map((subCat, catIndex) => (
                                <div key={catIndex}>
                                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-gray-800 mb-2.5 pb-1.5 border-b border-gray-100">
                                    {subCat.subCategoryName}
                                  </p>
                                  <ul className="space-y-1">
                                    {subCat?.products.map((product, subCatIndex) => (
                                      <li key={subCatIndex}>
                                        <Link
                                          href={`/products/${seoFriendlySlug(pro.categoryName)}/${seoFriendlySlug(subCat.subCategoryName)}/${seoFriendlySlug(product.productName)}`}
                                          className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors group text-gray-600 hover:text-gray-900"
                                        >
                                          <div className="w-9 h-9 rounded-md bg-white border border-gray-100 flex-shrink-0 overflow-hidden shadow-sm">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                              src={product.productImage || product.image || PH}
                                              alt={product.productName}
                                              width={36}
                                              height={36}
                                              className="w-full h-full object-contain p-1"
                                              onError={(e) => { e.currentTarget.src = PH; }}
                                            />
                                          </div>
                                          <span className="text-[12.5px] leading-tight">
                                            {product.productName}
                                          </span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                          </div>
                        </div>
                      </TabsContent>
                    );
                  })}
                </div>
              </Tabs>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Solutions */}
        <NavigationMenuList>
          <SolutionsDropdown getLinkClass={getLinkClass} />
        </NavigationMenuList>

        {/* Downloads */}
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

        {/* CEO's Desk */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={getLinkClass("/ceo-desk")}>
            <Link href="/ceo-desk">CEO's Desk</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
