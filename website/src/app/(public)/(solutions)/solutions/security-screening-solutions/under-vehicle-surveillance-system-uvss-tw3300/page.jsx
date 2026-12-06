import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title: "Under Vehicle Surveillance System TW3300 | UVSS Security | TimeWatch",
  description:
    "Secure your premises with TW3300 UVSS. High-resolution under-vehicle scanning, ALPR integration, and real-time monitoring for airports, government buildings, and events.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/security-screening-solutions/under-vehicle-surveillance-system-uvss-tw3300",
  },
  openGraph: {
    title: "Under Vehicle Surveillance System TW3300 | UVSS Security | TimeWatch",
    description:
      "Secure your premises with TW3300 UVSS. High-resolution under-vehicle scanning, ALPR integration, and real-time monitoring for airports, government buildings, and events.",
    url: "https://www.timewatchglobal.com/solutions/security-screening-solutions/under-vehicle-surveillance-system-uvss-tw3300",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/UVSS.png",
        width: 1200,
        height: 630,
        alt: "Under Vehicle Surveillance System TW3300 | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const relatedPages = [
  {
    href: "/solutions/inspection-detection-solutions/timescan-cargo-vehicle-inspection-system",
    tag: "Solution",
    label: "TimeScan Cargo and Vehicle Inspection System",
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
    href: "/how-does-a-boom-barrier-work",
    tag: "Guide",
    label: "How Does a Boom Barrier Work?",
  },
  {
    href: "/how-does-a-body-scanner-work",
    tag: "Guide",
    label: "How Does a Body Scanner Work?",
  },
  {
    href: "/products",
    tag: "Product range",
    label: "All Products",
  },
];

export default function UnderVehicleSurveillanceSystemUvssTw3300() {
  const faqs = [
    {
      question: "What is an Under Vehicle Surveillance System (UVSS)?",
      answer:
        "A UVSS is a security solution that scans and captures images of a vehicle’s underside to detect threats, contraband, or illegal modifications.",
    },
    {
      question: "Where can TW3300 UVSS be used?",
      answer:
        "It is ideal for government buildings, airports, metro stations, stadiums, corporate campuses, customs, and event venues.",
    },
    {
      question:
        "How does TW3300 improve security compared to manual inspection?",
      answer:
        "TW3300 delivers high-resolution, real-time imaging that is faster, more accurate, and more reliable than traditional inspection mirrors.",
    },
    {
      question: "Does TW3300 work in outdoor conditions?",
      answer:
        "Yes, the IP68-rated weatherproof design ensures it works in rain, dust, fog, and extreme outdoor conditions.",
    },
    {
      question: "Can TW3300 be integrated with license plate recognition?",
      answer:
        "Yes, it supports optional ALPR integration for automated vehicle identification.",
    },
  ];

  // 🔒 Hidden SEO Schema FAQ (JS object)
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
        heroSrc="/images/solutions/UVSS.png"
        heroAlt="Under Vehicle Surveillance System - TW3300"
        title="Under Vehicle Surveillance System - TW3300"
        intro="The TimeWatch TW3300 Under Vehicle Surveillance System (UVSS) is designed for high-security premises that require reliable and rapid under-vehicle inspection. Unlike traditional handheld mirrors, TW3300 delivers high-resolution color images of a vehicle’s underside in real time, ensuring faster, more accurate detection of hidden threats, contraband, or illegal modifications."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/uvss.jpg"
              alt="Consulting Hero"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>Advanced Vehicle Security with TW3300</h2>

          <p>
            The TimeWatch TW3300 Under Vehicle Surveillance System (UVSS) is
            designed for high-security premises that require reliable and
            rapid under-vehicle inspection. Unlike traditional handheld
            mirrors, TW3300 delivers high-resolution color images of a
            vehicle’s underside in real time, ensuring faster, more accurate
            detection of hidden threats, contraband, or illegal
            modifications.
          </p>

          <p>
            This makes TW3300 a preferred solution for government buildings,
            metro and railway stations, airports, border checkpoints,
            customs, large event venues, and corporate facilities at various locations worldwide.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Key Features of TW3300 UVSS</h2>
          <ul>
            <li>
              <strong>High-Resolution Imaging</strong> - Uses advanced CCD
              scanning technology to deliver clear images of the vehicle
              underside, ensuring nothing is missed.
            </li>
            <li>
              <strong>Real-Time Monitoring</strong> - Automatically scans
              and displays undercarriage images as vehicles pass at speeds
              of up to 65 km/h.
            </li>
            <li>
              <strong>Weatherproof Design (IP68)</strong> - Rugged,
              waterproof, and dustproof, ideal for outdoor installations in
              harsh outdoor conditions.
            </li>
            <li>
              <strong>Advanced Lighting</strong> - Equipped with LED
              lighting to ensure accurate imaging, even in low-light or
              foggy environments.
            </li>
            <li>
              <strong>Image Storage & Retrieval</strong> - Save up to
              10,000+ images with automatic deletion of old data; retrieve
              records by date, time, or license plate number.
            </li>
            <li>
              <strong>ALPR Integration (Optional)</strong> - Automated
              License Plate Recognition for seamless vehicle identity
              verification.
            </li>
            <li>
              <strong>Scalable & Flexible</strong> - Can be deployed at
              parking lots, checkpoints, or integrated with access control
              systems for multi-layered security.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>How TW3300 UVSS Works</h2>

          <ol>
            <li>
              <strong>Vehicle Enters Checkpoint</strong> - As the vehicle
              passes over the scanning unit, high-resolution cameras capture
              continuous images.
            </li>
            <li>
              <strong>Image Processing</strong> - The system instantly
              processes and displays the underside of the vehicle on the
              operator’s monitor.
            </li>
            <li>
              <strong>License Plate Recognition</strong> - With ALPR
              integration, vehicle details are automatically recorded and
              matched with access permissions.
            </li>
            <li>
              <strong>Operator Review</strong> - Security personnel can
              zoom, adjust contrast, or enhance images for a closer
              inspection.
            </li>
            <li>
              <strong>Data Storage</strong> - Images and vehicle logs are
              saved for compliance, audits, and investigations.
            </li>
          </ol>
        </SolutionCard>

        <SolutionCard>
          <h2>Applications of TW3300</h2>
          <ul>
            <li>
              <strong>Government Buildings</strong> - Prevent unauthorized
              entry of vehicles carrying hidden contraband or explosives.
            </li>
            <li>
              <strong>Metro & Railway Stations</strong> - Enhance passenger
              safety with rapid under-vehicle inspections during peak hours.
            </li>
            <li>
              <strong>Airports</strong> - Ensure secure and efficient
              vehicle movement at restricted areas and parking zones.
            </li>
            <li>
              <strong>Stadiums & Event Venues</strong> - Manage high traffic
              securely during cricket, football, or large cultural events.
            </li>
            <li>
              <strong>Corporate Campuses & IT Parks</strong> - Protect
              infrastructure and personnel with automated vehicle checks.
            </li>
            <li>
              <strong>Customs & Border Control</strong> - Detect illegal
              trafficking or hidden compartments at checkpoints.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Benefits of Choosing TW3300</h2>
          <ul>
            <li>
              <strong>Faster and more accurate</strong> than manual
              inspection methods
            </li>
            <li>
              <strong>Reduces manpower requirements</strong> and operational
              delays
            </li>
            <li>
              <strong>Prevents smuggling, terrorism,</strong> and
              unauthorized entry
            </li>
            <li>
              <strong>Provides long-term digital evidence</strong> for
              security audits
            </li>
            <li>
              <strong>Easy to install, relocate,</strong> and integrate with
              other systems
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
