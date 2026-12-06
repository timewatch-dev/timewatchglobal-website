import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title: "Hand Held Metal Detector TW-HH100 | Portable Security Screening | TimeWatch",
  description:
    "The TW-HH100 is a lightweight, accurate hand held metal detector for airports, metro stations, stadiums, and corporate offices. Up to 40 hours of battery life.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/hand-held-metal-detector-tw-hh100",
  },
  openGraph: {
    title: "Hand Held Metal Detector TW-HH100 | Portable Security Screening | TimeWatch",
    description:
      "The TW-HH100 is a lightweight, accurate hand held metal detector for airports, metro stations, stadiums, and corporate offices. Up to 40 hours of battery life.",
    url: "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/hand-held-metal-detector-tw-hh100",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/Hand-Held-Metal-Detector.png",
        width: 1200,
        height: 630,
        alt: "Hand Held Metal Detector TW-HH100 | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const relatedPages = [
  {
    href: "/solutions/inspection-detection-solutions/walk-through-metal-detector",
    tag: "Solution",
    label: "Walk-Through Metal Detector",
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
    href: "/how-does-a-door-frame-metal-detector-work",
    tag: "Guide",
    label: "How Does a Door Frame Metal Detector Work?",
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

export default function HandHeldMetalDetectorTWHH100() {
  const faqs = [
    {
      question: "What can the TW-HH100 detect?",
      answer:
        "It can detect metallic weapons, knives, wires, firearms, and other contraband items hidden on individuals or in bags.",
    },
    {
      question:
        "Is it suitable for high-traffic environments like metros or stadiums?",
      answer:
        "Yes, the TW-HH100 is built for continuous use in high-crowd environments without compromising accuracy or speed.",
    },
    {
      question: "Can it work in silent mode?",
      answer:
        "Yes, it has both sound and vibration alarms, allowing discreet detection in sensitive locations like embassies and courts.",
    },
    {
      question: "How long does the battery last?",
      answer:
        "It provides up to 40 hours of operation on a single charge, ideal for long-hour security shifts.",
    },
    {
      question: "Where is it commonly used?",
      answer:
        "Airports, metros, corporate offices, government facilities, schools, malls, stadiums, and event venues.",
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
        heroSrc="/images/solutions/Hand-Held-Metal-Detector.png"
        heroAlt="Consulting Hero"
        title="Hand Held Metal Detector - TW-HH100"
        intro="The TW-HH100 Hand Held Metal Detector is a lightweight, easy-to-use, and highly accurate security screening tool designed for quick detection of concealed metallic objects. Whether used in airports, metros, stadiums, schools, or corporate offices, it ensures smooth crowd flow while maintaining maximum safety standards."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/hhmd.jpg"
              alt="Hand Held Metal Detector TW-HH100 | TimeWatch"
              title="Hand Held Metal Detector TW-HH100 | TimeWatch"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>
            Hand Held Metal Detector - TW-HH100
          </h2>

          <p>
            The <strong>TW-HH100 Hand Held Metal Detector</strong> is a
            lightweight, easy-to-use, and highly accurate security screening
            tool designed for quick detection of concealed metallic objects.
            Whether used in{" "}
            <strong>
              airports, metros, stadiums, schools, or corporate offices
            </strong>
            , it ensures smooth crowd flow while maintaining maximum safety
            standards.
          </p>

          <p>
            Engineered for <strong>long-hour operations</strong>, the
            TW-HH100 combines{" "}
            <strong>sensitivity, durability, and ergonomic design</strong>,
            making it a preferred choice for security professionals worldwide.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Key Features of TW-HH100</h2>

          <ul>
            <li>
              <strong>High Detection Accuracy </strong> - Detects even small
              metallic objects like knives, wires, firearms, and contraband.
            </li>
            <li>
              <strong>Dual Alarm Mode </strong> - Sound + Vibration alarm
              for discreet operations in sensitive areas like embassies,
              courts, and government offices.
            </li>
            <li>
              <strong>Lightweight & Ergonomic Design </strong> - Easy to
              handle for long hours without fatigue.
            </li>
            <li>
              <strong>Rugged Build Quality </strong> - Designed to withstand
              continuous use in high-traffic environments.
            </li>
            <li>
              <strong>Long Battery Life </strong> - Up to 40 hours of
              operation, ensuring uninterrupted security coverage.
            </li>
            <li>
              <strong>Adjustable Sensitivity</strong> - Customize detection
              levels as per requirement.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Real-World Applications</h2>
          <ul>
            <li>
              <strong>Metro & Railway Stations</strong> - Thousands of passengers move through these environments daily. The TW-HH100 ensures smooth entry by detecting metallic threats without causing delays.
            </li>
            <li>
              <strong>Airports</strong> - Where quick turnaround and high passenger volume are critical, the device provides efficient frisking and baggage screening.
            </li>
            <li>
              <strong>Stadiums & Sports Arenas</strong> - The TW-HH100 helps prevent prohibited items from entering, ensuring fan safety during large-scale events.
            </li>
            <li>
              <strong>Corporate Offices & IT Parks</strong> - Companies rely on hand-held detectors for visitor and contract staff screening, safeguarding sensitive premises like data centres and server rooms.
            </li>
            <li>
              <strong>Malls, Schools & Event Venues</strong> - Used to create safe environments for visitors, staff, and students across a wide range of facilities.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Why Choose TimeWatch TW-HH100?</h2>
          <ul>
            <li>
              <strong>Precision Detection</strong> - Identifies metallic threats quickly, ensuring smooth entry without causing delays.
            </li>
            <li>
              Trusted by{" "}
              <strong>
                leading airports, metro authorities, and corporates
              </strong>{" "}
              worldwide.
            </li>
            <li>
              Designed for both{" "}
              <strong>indoor and outdoor security operations</strong>.
            </li>
            <li>
              Backed by <strong>TimeWatch’s service network</strong> for
              reliable after-sales support.
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
