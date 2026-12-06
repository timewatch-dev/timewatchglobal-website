import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title: "Advanced X-Ray Baggage Screening System | Airport Security | TimeWatch",
  description:
    "Secure high-traffic facilities with TimeWatch X-Ray baggage scanners. AI-enhanced screening for airports, metro stations, stadiums, and logistics hubs.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/advanced-x-ray-baggage-screening",
  },
  openGraph: {
    title: "Advanced X-Ray Baggage Screening System | Airport Security | TimeWatch",
    description:
      "Secure high-traffic facilities with TimeWatch X-Ray baggage scanners. AI-enhanced screening for airports, metro stations, stadiums, and logistics hubs.",
    url: "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/advanced-x-ray-baggage-screening",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/baggage-scanner2.png",
        width: 1200,
        height: 630,
        alt: "X-Ray Baggage Screening System | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const relatedPages = [
  {
    href: "/solutions/inspection-detection-solutions/hand-held-metal-detector-tw-hh100",
    tag: "Solution",
    label: "Hand Held Metal Detector TW-HH100",
  },
  {
    href: "/solutions/inspection-detection-solutions/walk-through-metal-detector",
    tag: "Solution",
    label: "Walk-Through Metal Detector",
  },
  {
    href: "/solutions/inspection-detection-solutions/explosive-narcotics-detector",
    tag: "Solution",
    label: "Explosive & Narcotics Trace Detector",
  },
  {
    href: "/how-does-a-body-scanner-work",
    tag: "Guide",
    label: "How Does a Body Scanner Work?",
  },
  {
    href: "/how-does-a-door-frame-metal-detector-work",
    tag: "Guide",
    label: "How Does a Door Frame Metal Detector Work?",
  },
  {
    href: "/products",
    tag: "Product range",
    label: "All Products",
  },
];

export default function HandHeldMetalDetectorTWHH100() {
  const faqs = [
    {
      question:
        "Can the scanner detect liquids and metallic threats accurately?",
      answer:
        "Yes, it automatically flags items like lighters, bottles, knives, and more using AI-enhanced image analysis and alerts.",
    },
    {
      question: "Are the images and logs retrievable?",
      answer:
        "Absolutely. Recorded imagery and video logs can be searched by item type or time, and exported for audit or review.",
    },
    {
      question: "Is the scanner suitable for mobile or remote deployment?",
      answer:
        "Yes, its software supports remote management, live video feeds, and flexible replay features, making it ideal for both fixed and temporary checkpoints.",
    },
    {
      question: "Is it compliant with international safety norms?",
      answer:
        "Yes, it features low X-ray leakage rates (≤0.9 μSv/h), energy-efficient modes, and follows global safety standards.",
    },
    {
      question: "Can it integrate with existing surveillance systems?",
      answer:
        "Yes, it supports PoE cameras, on-screen alerts, and seamless interface with security platforms.",
    },
  ];

  // 🔒 Hidden SEO Schema FAQ (not shown on page)
  const schemaFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {/* Meta Info & Schema FAQ */}
      <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }}
        />


      <SolutionShell
        heroSrc="/images/solutions/baggage-scanner2.png"
        heroAlt="baggage-scanner"
        title="Advanced X-Ray Baggage Screening Systems for Airports, Metro Stations & Security Facilities"
        intro="Ensuring safe and secure baggage screening is essential at busy hubs like airports, metro stations, railways, and other high-security facilities. The TimeWatch X-Ray Baggage Scanner (TW100100) solution offers reliable, high-performance inspection for items ranging from standard luggage to palletised cargo, enhancing detection while maintaining fast throughput."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/baggage-scanner.jpg"
              alt="X-Ray Baggage Scanner | TimeWatch"
              title="X-Ray Baggage Scanner | TimeWatch"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>Key Features & Benefits</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>
                High-Definition X-Ray Imaging with AI Overlays:
              </strong>{" "}
              Utilizing advanced algorithms, the system enhances images
              using multiple filters-such as edge, density, and color
              enhancements-for clear visibility. Dangerous items are
              automatically flagged with AI overlay boxes that track
              movement across the image.
            </li>

            <li>
              <strong>
                Enhanced Threat Detection with Smart Alarm System:
              </strong>{" "}
              The scanner identifies hazardous items like knives, lighters,
              liquids, and electronics, and triggers alarms via voice,
              light, and belt stoppage. Each threat is logged and
              categorized for later review.
            </li>

            <li>
              <strong>Dual Camera Monitoring & Robust Storage:</strong>{" "}
              Equipped with entrance and exit cameras plus optional PoE/IP
              cameras for live surveillance and playback. Enables recording
              patient-package insights and stores up to millions of images,
              supported by RAID-based backup.
            </li>

            <li>
              <strong>Flexible Display Modes & Image Manipulation:</strong>{" "}
              Operates in security or surveillance modes. Supports image
              enhancements such as inversion, pseudo-color, organic
              stripping, and high-energy contrast-all to improve object
              visibility and accuracy.
            </li>

            <li>
              <strong>
                User-Friendly Interface & Reliable Diagnostics:
              </strong>{" "}
              Operates on embedded Linux with intuitive GUIs and web access.
              Includes self-diagnostics, error logs, user management, and
              seamless remote updates.
            </li>

            <li>
              <strong>Comprehensive Scene Applications:</strong> Ideal for
              high-security or high-volume environments including airports,
              metro stations, government buildings, large event venues, and
              logistics hubs.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Application Scenarios</h2>
          <ul>
            <li>
              <strong>Metro & Railway Stations</strong> - Thousands of passengers move through these environments daily. The scanner ensures smooth entry by detecting threats without causing delays.
            </li>
            <li>
              Airports, for securing check-in counters and cargo lanes
            </li>
            <li>
              Metro & Railway Stations, to ensure commuter and vendor safety
            </li>
            <li>
              Stadiums & Event Venues, for instant screening during major
              events
            </li>
            <li>
              Government Facilities & Sensitive Buildings, for personnel and
              container checks
            </li>
            <li>
              Exhibition Halls & Large Public Spaces, to strengthen security
              with minimal delay
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h3>Benefits at a Glance</h3>
          <ul>
            <li>Improved Security with AI-assisted threat detection</li>
            <li>
              Fast Throughput, thanks to high-resolution scans and conveyor
              automation
            </li>
            <li>
              Operational Efficiency, reducing manual checks and human error
            </li>
            <li>
              Comprehensive Oversight, with image logging and multi-camera
              recording
            </li>
            <li>
              Scalability, adaptable from airports to large event venues worldwide
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
