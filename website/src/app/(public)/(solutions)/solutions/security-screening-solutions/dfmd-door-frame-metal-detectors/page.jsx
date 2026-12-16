import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title:
    "Door Frame Metal Detector | Multi-Zone DFMD Security | TimeWatch",
  description:
    "TimeWatch Door Frame Metal Detectors with 6, 12, and 24-zone detection. Suitable for airports, metro stations, stadiums, schools, malls, and corporate offices.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/security-screening-solutions/dfmd-door-frame-metal-detectors",
  },
  openGraph: {
    title: "Door Frame Metal Detector | Multi-Zone DFMD Security | TimeWatch",
    description:
      "TimeWatch Door Frame Metal Detectors with 6, 12, and 24-zone detection. Suitable for airports, metro stations, stadiums, schools, malls, and corporate offices.",
    url: "https://www.timewatchglobal.com/solutions/security-screening-solutions/dfmd-door-frame-metal-detectors",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/sub/DFMD.jpg",
        width: 1200,
        height: 630,
        alt: "Door Frame Metal Detector | TimeWatch",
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
    href: "/solutions/inspection-detection-solutions/hand-held-metal-detector-tw-hh100",
    tag: "Solution",
    label: "Hand Held Metal Detector TW-HH100",
  },
  {
    href: "/solutions/inspection-detection-solutions/advanced-x-ray-baggage-screening",
    tag: "Solution",
    label: "Advanced X-Ray Baggage Screening",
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

export default function DfmdDoorFrameMetalDetectors() {
  const faqs = [
    {
      question: "How many DFMD models does TimeWatch offer?",
      answer:
        "We provide 6-zone, 12-zone, and 24-zone DFMDs, allowing customers to select the right one based on security and footfall.",
    },
    {
      question: "Are these detectors safe for everyone?",
      answer:
        "Yes. They are completely safe for pregnant women, people with pacemakers, and school children, with no harmful radiation.",
    },
    {
      question: "Can sensitivity be adjusted for different places?",
      answer:
        "Yes, each zone can be adjusted from 0 to 100 sensitivity levels, which means you can fine-tune detection for different environments like schools, malls, or airports.",
    },
    {
      question: "How long does installation take?",
      answer:
        "Most DFMDs can be set up in under 20 minutes, making them easy to deploy even for temporary events.",
    },
    {
      question: "Do they provide entry data for reporting?",
      answer:
        "Yes, all models include traffic counters to track the number of people passing through and the number of alarms triggered.",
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
        heroSrc="/images/solutions/sub/DFMD.jpg"
        heroAlt="Consulting Hero"
        title="Door Frame Metal Detector"
        intro="In today’s world, managing security at busy entry points like airports, metro stations, stadiums, schools, and corporate offices is a growing challenge. TimeWatch brings a reliable, accurate, and easy-to-use solution with its Door Frame Metal Detectors (DFMDs)."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions-banner.jpg"
              alt="Consulting Hero"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>Smarter Security for Every Entry Point</h2>

          <p>
            In today’s world, managing security at busy entry points like
            airports, metro stations, stadiums, schools, and corporate
            offices is a growing challenge. TimeWatch brings a reliable,
            accurate, and easy-to-use solution with its Door Frame Metal
            Detectors (DFMDs).
          </p>

          <p>
            Unlike older detectors that only give a generic alert, TimeWatch
            DFMDs use multi-zone technology to pinpoint the exact body
            location of a concealed metal object. This not only increases
            detection accuracy but also reduces screening delays, making it
            easier for security staff to handle high footfall without
            compromising on safety.
          </p>

          <p>
            Our DFMDs are trusted for seamless entry control in both public and private spaces worldwide.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Key Features of TimeWatch DFMDs</h2>
          <h3>(1) Multi-Zone Precision</h3>
          <p>
            <strong>
              TimeWatch DFMDs are available in 6-zone, 12-zone, and 24-zone
              models, ensuring every site has the right fit.
            </strong>
          </p>
          <ul>
            <li>
              6-Zone DFMD - Best for schools, colleges, small offices, and
              clinics.
            </li>
            <li>
              6-Zone DFMD - Best for schools, colleges, small offices, and
              clinics.
            </li>
            <li>
              24-Zone DFMD - Designed for high-security facilities like
              airports, metro stations, embassies, corporate data centers,
              and stadiums where precision is critical.
            </li>
          </ul>
          <p>
            Every zone’s sensitivity can be customized. For example, airports
            can set a high sensitivity level to detect even small knives,
            while a school may choose a moderate level to avoid unnecessary
            alarms from coins or belt buckles.
          </p>

          <h3>(2) Rapid Setup & Easy Operation</h3>
          <p>
            Security teams don’t need advanced training. Most models can be
            installed in less than 20 minutes, with a user-friendly LCD
            display that shows footfall, alerts, and alarm zones in
            real-time.
          </p>
          <h3>(3) Visual & Audio Indicators</h3>
          <p>
            The LED indicators on the sides show the exact body part where
            metal is detected, while buzzers and alarms immediately notify
            guards. This helps speed up checks, especially in high-traffic
            areas like metro stations and sports stadiums.
          </p>

          <h3>(4) Built-In Traffic Counters</h3>
          <p>
            Each unit records how many people have walked through and how
            many alarms were triggered. This is particularly useful in audit
            reports, event planning, and crowd management.
          </p>
          <h3>(5) Safe for Everyone</h3>
          <p>
            Our DFMDs are completely safe for pregnant women, people with
            pacemakers, and electronic devices, making them suitable for
            hospitals, schools, and universities.
          </p>
          <h3>(6) Real-World Applications</h3>
          <ul>
            <li>
              Airports & Metro Stations: Manage thousands of passengers daily with accurate screening, reducing delays while improving safety.
            </li>
            <li>
              Stadiums & Sports Arenas: Prevent entry of prohibited items during high-footfall events while ensuring crowd safety.
            </li>
            <li>
              Schools, Colleges, and Universities: Create a safer learning environment by keeping unauthorised objects out.
            </li>
            <li>
              Corporate Offices and IT Parks: Secure restricted zones like server rooms, R&D labs, or HR areas.
            </li>
            <li>
              Shopping Malls & Public Events: Manage festival rushes, sales,
              and cultural events without overcrowding or missed security
              threats.
            </li>
            <li>
              Government Buildings & Embassies: Enhance protection with
              multi-zone screening in highly sensitive facilities
            </li>
          </ul>

          <h3>(7) Why Choose TimeWatch DFMDs?</h3>
          <ul>
            <li>Multi-zone models (6, 12, 24) for tailored needs</li>
            <li>Adjustable sensitivity for accurate results</li>
            <li>Quick installation and easy operation</li>
            <li>Real-time counters for audits and planning</li>
            <li>Trusted by security professionals across various sectors</li>
            <li>Backed by TimeWatch’s after-sales support and training</li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
