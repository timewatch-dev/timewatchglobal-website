import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title: "TimeScan Vehicle & Cargo Inspection System | X-Ray Vehicle Scanner | TimeWatch",
  description:
    "Enhance vehicle security with TimeScan cargo and car inspection system. Dual-energy X-ray scanning, high penetration power, and ALPR integration.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/timescan-cargo-vehicle-inspection-system",
  },
  openGraph: {
    title: "TimeScan Vehicle & Cargo Inspection System | X-Ray Vehicle Scanner | TimeWatch",
    description:
      "Enhance vehicle security with TimeScan cargo and car inspection system. Dual-energy X-ray scanning, high penetration power, and ALPR integration.",
    url: "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/timescan-cargo-vehicle-inspection-system",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/timescan-cargo-vehicle-inspection-system.png",
        width: 1200,
        height: 630,
        alt: "TimeScan Vehicle & Cargo Inspection System | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const relatedPages = [
  {
    href: "/solutions/inspection-detection-solutions/under-vehicle-surveillance-system-uvss-tw3300",
    tag: "Solution",
    label: "Under Vehicle Surveillance System TW3300",
  },
  {
    href: "/solutions/inspection-detection-solutions/advanced-x-ray-baggage-screening",
    tag: "Solution",
    label: "Advanced X-Ray Baggage Screening",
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
    href: "/how-does-a-boom-barrier-work",
    tag: "Guide",
    label: "How Does a Boom Barrier Work?",
  },
  {
    href: "/products",
    tag: "Product range",
    label: "All Products",
  },
];

export default function WalkThroughMetalDetectorTWND800() {
  const faqs = [
    {
      question: "Is TimeScan safe for drivers and passengers?",
      answer:
        "Yes, the driver and passengers exit the vehicle during scanning, ensuring zero radiation exposure.",
    },
    {
      question: "What type of vehicles can TimeScan inspect?",
      answer:
        "Cars, buses, vans, and cargo box vehicles can all be scanned effectively.",
    },
    {
      question: "Can TimeScan detect drugs or explosives?",
      answer:
        "Yes, its dual-energy imaging technology helps identify organic, inorganic, and metallic substances, including explosives and narcotics.",
    },
    {
      question: "Can the system integrate with license plate recognition?",
      answer:
        "Yes, TimeScan supports ALPR integration for automatic vehicle identification.",
    },
    {
      question: "Is it suitable for temporary event sites?",
      answer:
        "Yes, its small footprint and mobile design make it easy to deploy at stadiums, fairs, and temporary checkpoints.",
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
        heroSrc="/images/solutions/timescan-cargo-vehicle-inspection-system.png"
        heroAlt="timescan-cargo-vehicle-inspection-system"
        title="TimeScan Cargo & Vehicle Inspection System"
        intro="The TimeScan Cargo & Vehicle Inspection System is designed to deliver fast, reliable, and secure screening of cars, buses, and commercial vehicles. Built with advanced X-ray imaging technology, it helps detect hidden threats such as weapons, explosives, drugs, and contraband without interrupting traffic flow."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/cargo-canner.jpg"
              alt="Walk-Through-Metal-Detector-TWND"
              title="Walk-Through-Metal-Detector-TWND"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>
            Advanced Vehicle Security Screening for Safer Premises
          </h2>

          <p>
            This system ensures drivers and passengers remain outside the
            vehicle during scanning, making the process completely safe from
            radiation exposure. With its powerful 200KV or optional 320KV
            X-ray generator and high-resolution L-shaped detectors, TimeScan
            provides unmatched penetration and crystal-clear imaging.
          </p>
          <p>
            Whether installed at government buildings, metro and railway
            checkpoints, airports, customs, or event venues, TimeScan
            enhances security and prevents unauthorized items from slipping
            through.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Key Features of TimeScan</h2>
          <ul>
            <li>
              <strong>Mobile Scanning System</strong> - The X-ray scanner
              moves automatically on rails, so vehicles don’t need to drive
              through, saving time and effort.
            </li>
            <li>
              <strong>Small Footprint Design</strong> - Requires minimal
              space with no heavy construction, making installation quick
              and straightforward.
            </li>
            <li>
              <strong>Dual-Energy Imaging</strong> - Accurately
              differentiates between organic, inorganic, and metallic items,
              giving operators greater visibility.
            </li>
            <li>
              <strong>High Penetration Power</strong> - Detects up to 50 mm
              steel (200KV) or 70 mm steel (320KV), ensuring even dense
              materials can be scanned.
            </li>
            <li>
              <strong>Automatic License Plate Recognition (ALPR)</strong> -
              Seamlessly integrates with vehicle identification for
              high-traffic facilities.
            </li>
            <li>
              <strong>Powerful Imaging Functions</strong> - Zoom, reverse
              colors, strip organic/inorganic matter, brighten/darken, and
              local image enhancement to spot concealed threats.
            </li>
            <li>
              <strong>Safe & Compliant</strong> - Meets GB15208.0-2005
              safety standards with minimal X-ray leakage and film safety
              guarantee.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h3>Applications of TimeScan</h3>
          <ul>
            <li>
              <strong>Government Buildings</strong> - Prevent unauthorized
              or dangerous goods from entering sensitive premises.
            </li>
            <li>
              <strong>Airports & Metro Stations</strong> - Secure entry
              points by scanning taxis, buses, and delivery vehicles.
            </li>
            <li>
              <strong>Customs & Border Checkpoints</strong> - Detect
              smuggling and contraband at state and international borders.
            </li>
            <li>
              <strong>Military Bases</strong> - Protect high-security
              facilities by identifying hidden weapons and explosives.
            </li>
            <li>
              <strong>Event Venues & Stadiums</strong> - Manage large crowds
              while keeping vehicles free from security risks.
            </li>
            <li>
              <strong>Corporate Campuses & SEZs</strong> - Monitor logistics
              and delivery vehicles entering workplace premises.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Technical Specifications</h2>
          <ul>
            <li>
              <strong>Tunnel Size:</strong> 3m (W) x 3m (H) - customizable
            </li>
            <li>
              <strong>Scanning Speed:</strong> 0.2 m/s
            </li>
            <li>
              <strong>Steel Penetration:</strong> 50mm (200KV), 70mm (320KV)
            </li>
            <li>
              <strong>Resolution:</strong> Vertical 2mm / Horizontal 1.3mm
            </li>
            <li>
              <strong>Monitor:</strong> 24-inch HD LCD with lockable console
            </li>
            <li>
              <strong>Noise Level:</strong> &lt;65 dB
            </li>
            <li>
              <strong>Operating Temp:</strong> 5°C-45°C
            </li>
            <li>
              <strong>Power:</strong> Max 4KVA
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Why Choose TimeWatch TimeScan?</h2>

          <ul>
            <li>
              Trusted by organisations at critical facilities worldwide.
            </li>
            <li>
              24x7 support and service presence for hassle-free operations.
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
