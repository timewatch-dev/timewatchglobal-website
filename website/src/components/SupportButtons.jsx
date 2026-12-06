"use client";

import { ArrowUp } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function SupportButtons() {
  const [showScroll, setShowScroll] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let timeout;
    const handleScroll = () => {
      setShowScroll(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowScroll(false), 1000);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const excludedPaths = [
    "/access-control-security-gate-manufacturer-in-India",
    "/ai-face-t7hd",
    "/biometric-attendance-access-control-system",
    "/biometric-attendance-system-bio-1se-india",
    "entrance-control-systems-secure-intelligent-pedestrian",
  ];

  const shouldExclude = excludedPaths.some((p) => pathname.includes(p));

  if (pathname.includes("/biometric-attendance-system-bio-1se-india")) {
    return null;
  }

  return (
    <>
      {/* Fixed right-side WhatsApp button */}
      <div
        className={`fixed right-4 ${
          shouldExclude ? "bottom-[20px]" : "bottom-[66px]"
        } md:right-[11px] md:bottom-20 z-10 flex flex-col gap-2 w-[160px] items-end`}
      >
        <a
          href="https://wa.me/+971523744121?text=Hello%20TimeWatch%2C%20I'm%20interested%20in%20your%20product%20or%20services.%20Please%20assist%20me!"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with TimeWatch on WhatsApp"
          className="group flex items-center bg-transparent hover:bg-[#25D366] text-white rounded-full shadow-lg w-[45px] h-[45px] lg:w-[55px] lg:h-[55px] hover:w-36 transition-all duration-300 overflow-hidden"
        >
          <div className="flex items-center justify-center w-[45px] h-[45px] lg:w-[55px] lg:h-[55px] shrink-0">
            <Image
              src="/images/whatsapp.png"
              alt="WhatsApp"
              width={55}
              height={55}
              className="w-full h-full object-contain"
              priority={false}
            />
          </div>
          <span className="ml-2 text-sm font-medium opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </div>

      {/* Scroll-to-top button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          className="fixed left-2 bottom-2 md:left-4 md:bottom-4 !z-[99999] flex items-center justify-center w-12 h-12 bg-primary text-white rounded-lg shadow-lg hover:bg-primary/80 transition-all duration-300 cursor-pointer"
        >
          <ArrowUp className="w-6 h-6" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
