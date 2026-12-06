"use client";

import React from "react";
import Link from "next/link";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import {
  Users,
  ShieldCheck,
  Building2,
  UserCheck,
  ScanSearch,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { solutions } from "@/data/menuItems";

const CATEGORY_META = {
  "Workforce & HR Solutions": {
    icon: Users,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  "Security Screening Solutions": {
    icon: ShieldCheck,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
  },
  "Facility & Membership Management": {
    icon: Building2,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  "Visitor & Access Management": {
    icon: UserCheck,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  "Inspection Detection Solutions": {
    icon: ScanSearch,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
};

function CategoryCard({ category }) {
  const meta = CATEGORY_META[category.category] || {
    icon: ChevronRight,
    iconBg: "bg-gray-50",
    iconColor: "text-gray-500",
  };
  const Icon = meta.icon;

  return (
    <div className="bg-white p-4 hover:bg-gray-50/70 transition-colors group">
      <Link
        href={`/solutions/${category.categoryUrl}`}
        className="flex items-center gap-2.5 mb-3"
      >
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.iconBg}`}
        >
          <Icon className={`w-4 h-4 ${meta.iconColor}`} />
        </div>
        <span className="font-semibold text-gray-800 text-[13px] leading-tight group-hover:text-primary transition-colors">
          {category.category}
        </span>
        <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-primary ml-auto transition-colors" />
      </Link>
      <ul className="pl-[42px] space-y-1.5">
        {category.subCategories.map((sub, j) => (
          <li key={j}>
            <Link
              href={`/solutions/${category.categoryUrl}/${sub.subCategoryUrl}`}
              className="text-[12.5px] text-gray-500 hover:text-primary transition-colors line-clamp-1 leading-snug"
            >
              {sub.subCategory}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SolutionsDropdown({ getLinkClass }) {
  const topFour = solutions.slice(0, 4);
  const inspection = solutions[4];

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="flex items-center gap-1 hover:!bg-transparent !bg-transparent data-[active=true]:!text-primary hover:!text-primary focus:!text-primary text-[18px] font-semibold !text-black">
        <Link href="/solutions" className={getLinkClass("/solutions")}>
          Solutions
        </Link>
      </NavigationMenuTrigger>

      <NavigationMenuContent className="p-0 !border-0 -translate-x-[46%]">
        <div className="bg-white border border-gray-100 shadow-2xl rounded-xl overflow-hidden w-[860px]">

          {/* 2×2 grid */}
          <div className="grid grid-cols-2 gap-px bg-gray-100">
            {topFour.map((category, i) => (
              <CategoryCard key={i} category={category} />
            ))}
          </div>

          {/* Inspection Detection — full width with horizontal links */}
          {inspection && (() => {
            const meta = CATEGORY_META[inspection.category] || {};
            const Icon = meta.icon || ScanSearch;
            return (
              <div className="bg-gray-50/60 border-t border-gray-100 px-5 py-4">
                <Link
                  href={`/solutions/${inspection.categoryUrl}`}
                  className="flex items-center gap-2.5 mb-3 group w-fit"
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.iconBg || "bg-orange-50"}`}
                  >
                    <Icon className={`w-4 h-4 ${meta.iconColor || "text-orange-600"}`} />
                  </div>
                  <span className="font-semibold text-gray-800 text-[13px] group-hover:text-primary transition-colors">
                    {inspection.category}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-primary transition-colors" />
                </Link>
                <ul className="pl-[42px] flex flex-wrap gap-x-5 gap-y-1.5">
                  {inspection.subCategories.map((sub, j) => (
                    <li key={j} className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
                      <Link
                        href={`/solutions/${inspection.categoryUrl}/${sub.subCategoryUrl}`}
                        className="text-[12.5px] text-gray-500 hover:text-primary transition-colors"
                      >
                        {sub.subCategory}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })()}

          {/* Footer bar */}
          <div className="bg-primary/[0.03] border-t border-gray-100 px-5 py-2.5 flex items-center justify-between">
            <span className="text-[12px] text-gray-400">
              Security and workforce management solutions
            </span>
            <Link
              href="/solutions"
              className="flex items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline"
            >
              View all solutions
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
