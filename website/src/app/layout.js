import "./globals.css";
import { Rajdhani } from "next/font/google";
// Off until this site has its own GTM container. The fallback in GTM.jsx is
// GTM-NNJTRPC, which is India's, and the deploy builds without an .env, so
// setting NEXT_PUBLIC_GTM_ID would not change what ships.
// import GTM from "@/components/GTM";
import ClientLayout from "@/components/ClientLayout"; // ✅ New client wrapper
import BodyFontScope from "@/components/BodyFontScope";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://www.timewatchglobal.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "TimeWatch",
  "alternateName": "TimeWatch Global",
  "subOrganization": [
    { "@type": "Organization", "name": "TimeWatch Arabia", "url": "https://www.timewatcharabia.com" },
    { "@type": "Organization", "name": "TimeWatch UAE", "url": "https://www.timewatchuae.com" },
  ],
  "url": "https://www.timewatchglobal.com",
  "logo": "https://www.timewatchglobal.com/timewatch-logo.svg",
  "slogan": "Presence perfect",
  "foundingDate": "2015",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Office 404-09, 4th Floor, Mohammad Saeed Hareb Building, 29 Al Ittihad Road, Port Saeed, Deira",
    "addressLocality": "Dubai",
    "addressCountry": "AE",
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "sales",
      "telephone": "+971-52-374-4121",
      "email": "mohsin@timewatchglobal.com",
      "areaServed": ["AE", "SA", "KW", "OM", "BH", "EG", "QA", "NG", "KE"],
      "availableLanguage": ["English", "Arabic"],
    },
  ],
  "sameAs": [
    "https://www.timewatchindia.com",
    "https://www.facebook.com/TimeWatchindia1",
    "https://www.instagram.com/timewatchindiainfocom",
    "https://x.com/timewatchbiome",
    "https://www.youtube.com/@Timewatchinfocomindia",
    "https://www.linkedin.com/company/timewatchindia",
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Biometric Attendance, Baggage Scanners, DFMD, Parking & Security Automation Solutions | TimeWatch",
  description:
    "TimeWatch provides biometric attendance systems, baggage scanners, DFMDs, boom barriers, turnstiles, UVSS, ANPR cameras, and parking management solutions for smart access control and security automation worldwide.",
  alternates: {
    canonical: "https://www.timewatchglobal.com/",
    languages: {
      "x-default": "https://www.timewatchglobal.com/",
      "en-IN": "https://www.timewatchindia.com/",
      "en-SA": "https://www.timewatcharabia.com/",
      "en-AE": "https://www.timewatchuae.com/",
    },
  },
  openGraph: {
    type: "website",
    siteName: "TimeWatch",
    locale: "en_GB",
    url: SITE_URL,
    title:
      "TimeWatch - Biometric Attendance, Baggage Scanners, DFMD, Parking & Security Automation Solutions",
    description:
      "TimeWatch delivers biometric attendance, baggage scanners, DFMDs, boom barriers, turnstiles, UVSS, ANPR cameras, and parking management systems for advanced access control and security automation worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "TimeWatch - Biometric Attendance & Security Automation Solutions",
    description:
      "Biometric attendance, baggage scanners, DFMDs, boom barriers, turnstiles, UVSS, ANPR cameras, and parking management systems for advanced access control and security automation worldwide.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={rajdhani.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      {/* <GTM /> */}
      <body className={rajdhani.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-primary focus:font-semibold focus:rounded focus:shadow-lg"
        >
          Skip to main content
        </a>
        {/* Open Sans body text on every page; header and footer sit outside the scope inside ClientLayout */}
        <ClientLayout>
          <BodyFontScope>{children}</BodyFontScope>
        </ClientLayout>
      </body>
    </html>
  );
}
