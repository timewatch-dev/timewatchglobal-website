"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

const SOLUTION_META = {
  "Workforce & HR Solutions": {
    icon: Users,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
    description:
      "Manage attendance, shifts, payroll and field staff with biometric and mobile-based solutions.",
  },
  "Security Screening Solutions": {
    icon: ShieldCheck,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    description:
      "Physical security systems including access control terminals and perimeter protection.",
  },
  "Facility & Membership Management": {
    icon: Building2,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    description:
      "Canteen and gym management with biometric member check-in and usage tracking.",
  },
  "Visitor & Access Management": {
    icon: UserCheck,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    description:
      "Turnstile gates, flap barriers, and visitor systems for controlled pedestrian access.",
  },
  "Inspection Detection Solutions": {
    icon: ScanSearch,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    description:
      "X-ray scanners, metal detectors, explosive detectors, and vehicle inspection systems.",
  },
};

export default function SolutionsDropdown({ getLinkClass }) {
  const [active, setActive] = useState(solutions[0].category);

  const activeSolution = solutions.find((s) => s.category === active) || solutions[0];
  const meta = SOLUTION_META[active] || {
    icon: ChevronRight,
    iconBg: "bg-gray-50",
    iconColor: "text-gray-500",
    description: "",
  };
  const Icon = meta.icon;

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="flex items-center gap-1 hover:!bg-transparent !bg-transparent data-[active=true]:!text-primary hover:!text-primary focus:!text-primary text-[18px] font-semibold !text-black">
        <Link href="/solutions" className={getLinkClass("/solutions")}>
          Solutions
        </Link>
      </NavigationMenuTrigger>

      <NavigationMenuContent className="!w-[90vw] 2xl:!w-[72vw] !fixed !left-1/2 !-translate-x-1/2 z-50 !top-[75px] !p-0 !border-0 !shadow-2xl rounded-2xl">
        <div
          className="bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden"
          style={{ width: "100%" }}
        >
          <div className="flex">
            {/* ── Left sidebar ── */}
            <div
              className="bg-[#f8f9fb] border-r border-gray-100 flex-shrink-0 flex flex-col"
              style={{ width: 300 }}
            >
              <div className="px-4 pt-4 pb-2">
                <span className="text-[11.5px] font-bold uppercase tracking-widest text-gray-400">
                  By Solution
                </span>
              </div>

              <div className="px-2 pb-2 flex flex-col gap-0.5 flex-1">
                {solutions.map((sol, i) => {
                  const m = SOLUTION_META[sol.category] || {};
                  const SIcon = m.icon || ChevronRight;
                  const isActive = active === sol.category;
                  return (
                    <button
                      key={i}
                      onMouseEnter={() => setActive(sol.category)}
                      className={[
                        "group w-full text-left py-2.5 pl-3 pr-3 rounded-lg",
                        "flex items-center justify-between gap-2",
                        "text-[14px] font-medium uppercase transition-all duration-150",
                        "border-l-[3px] border-transparent cursor-pointer",
                        isActive
                          ? "bg-primary/80 text-white shadow-sm"
                          : "bg-transparent text-gray-800 hover:text-primary",
                      ].join(" ")}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <SIcon
                          className={`w-[18px] h-[18px] flex-shrink-0 ${
                            isActive ? "text-white" : "text-gray-500 group-hover:text-primary"
                          }`}
                        />
                        <span className="leading-tight">{sol.category}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 flex-shrink-0 transition-opacity ${
                          isActive ? "opacity-100 text-white" : "opacity-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Sidebar footer */}
              <div className="px-4 py-3 border-t border-gray-100">
                <Link
                  href="/solutions"
                  className="flex items-center gap-1.5 text-[13.5px] font-semibold text-primary hover:underline"
                >
                  All solutions
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* ── Right panel ── */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Panel header */}
              <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-gray-100 border border-primary flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[16px] font-bold text-gray-900 leading-tight">
                      {activeSolution.category}
                    </p>
                    <p className="text-[13.5px] text-gray-400 mt-0.5 leading-snug">
                      {meta.description}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/solutions/${activeSolution.categoryUrl}`}
                  className="flex items-center gap-1 text-[13.5px] font-semibold text-primary hover:underline flex-shrink-0 mt-1"
                >
                  Explore
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Subcategory image cards */}
              <div className="p-5 overflow-y-auto max-h-[480px]">
                <div className="grid grid-cols-3 gap-3">
                  {activeSolution.subCategories.map((sub, j) => (
                    <Link
                      key={j}
                      href={`/solutions/${activeSolution.categoryUrl}/${sub.subCategoryUrl}`}
                      className="group rounded-xl border border-gray-100 overflow-hidden hover:border-primary/30 hover:shadow-md transition-all duration-200"
                    >
                      {/* Image */}
                      <div className="relative aspect-[3/2] bg-gray-50 overflow-hidden">
                        <Image
                          src={sub.subCategoryImage}
                          alt={sub.subCategory}
                          fill
                          sizes="(min-width: 1536px) 400px, 360px"
                          quality={90}
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      {/* Label */}
                      <div className="px-3 py-2.5 flex items-center justify-between gap-1 bg-white">
                        <span className="text-[15.5px] text-gray-700 group-hover:text-gray-900 transition-colors leading-snug line-clamp-2">
                          {sub.subCategory}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-primary flex-shrink-0 transition-colors" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
