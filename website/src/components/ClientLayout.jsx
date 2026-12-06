"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SupportButtons from "@/components/SupportButtons";
import { useEffect } from "react";
import LandingHeader from "./LandingHeader";

export default function ClientLayout({ children }) {
  const pathname = usePathname();

  const hideLayout = [
    "/biometric-attendance-system-bio-1se-india",
    "/ai-face-t7hd",
    "/biometric-attendance-access-control-system",
    "/entrance-control-systems-secure-intelligent-pedestrian",
  ].includes(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {!hideLayout && <Header />}
      {hideLayout && <LandingHeader />}

      <div id="main-content">{children}</div>

      {!hideLayout && <Footer />}

      <SupportButtons />
    </>
  );
}
