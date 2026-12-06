import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title: "Door Frame Metal Detector | Multi-Zone Entry Screening | TimeWatch",
  description:
    "Ensure secure entry at airports, metro stations, stadiums, and offices with TimeWatch Door Frame Metal Detectors. 8-zone detection, audio-visual alerts, and high throughput.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/dfmd-door-frame-metal-detectors",
  },
  openGraph: {
    title: "Door Frame Metal Detector | Multi-Zone Entry Screening | TimeWatch",
    description:
      "Ensure secure entry at airports, metro stations, stadiums, and offices with TimeWatch Door Frame Metal Detectors. 8-zone detection, audio-visual alerts, and high throughput.",
    url: "https://www.timewatchglobal.com/solutions/inspection-detection-solutions/dfmd-door-frame-metal-detectors",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/baggage-scanner.png",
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

export default function HandHeldMetalDetectorTWHH100() {
  const faqs = [
    {
      question: "How many zones does the Walk-Through Metal Detector support?",
      answer:
        "The Walk-Through Metal Detector features an 8-zone detection system, allowing security staff to identify the exact location of metallic objects on the body for quicker screening.",
    },
    {
      question: "Is the Walk-Through Metal Detector suitable for airports and metro stations?",
      answer:
        "Yes, it is widely used in high-traffic areas such as airports, metro and railway stations, stadiums, and government buildings, offering reliable and fast screening.",
    },
    {
      question: "Does the Walk-Through Metal Detector offer adjustable sensitivity?",
      answer:
        "Yes, it comes with adjustable sensitivity levels, enabling operators to detect small metallic objects while avoiding false alarms from harmless items.",
    },
    {
      question: "What types of alerts does the Walk-Through Metal Detector provide?",
      answer:
        "It provides both audio and visual LED indicators, making it easier for security teams to quickly identify suspicious items.",
    },
    {
      question: "Where can the Walk-Through Metal Detector be installed?",
      answer:
        "It can be installed at airports, metro stations, stadiums, corporate offices, schools, shopping malls, and government institutions for advanced entry screening.",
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
        heroSrc="/images/solutions/baggage-scanner.png"
        heroAlt="Consulting Hero"
        title="Walk-Through Metal Detector"
        intro="In today’s world, managing security at busy entry points like airports, metro stations, stadiums, schools, and corporate offices is a growing challenge. TimeWatch brings a reliable, accurate, and easy-to-use solution with its Door Frame Metal Detectors (DFMDs)."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/baggage-scanner.jpg"
              alt="Walk-Through Metal Detector | TimeWatch"
              title="Walk-Through Metal Detector | TimeWatch"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>
            Advanced Multi-Zone Security Screening for High-Traffic Areas
          </h2>

          <p>
            Security is non-negotiable in today’s world, especially in
            high-traffic locations like airports, metro stations, stadiums,
            government offices, schools, and malls. The Walk-Through Metal
            Detector from TimeWatch is designed to provide fast, reliable,
            and precise entry screening that enhances safety while ensuring
            a smooth flow of people.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h3>Key Features of the Walk-Through Metal Detector</h3>

          <ul>
            <li>
              <strong>8-Zone Detection System:</strong> The device is
              equipped with 8 detection zones, allowing security personnel
              to pinpoint the exact location of metallic objects on the body
              (head, torso, arms, or legs). This ensures quicker inspections
              and reduces delays.
            </li>
            <li>
              <strong>Adjustable Sensitivity Levels:</strong> Operators can
              fine-tune sensitivity to detect even small metallic objects
              like blades or concealed weapons, while minimizing false
              alarms from harmless items such as keys or belts.
            </li>
            <li>
              <strong>Audio & Visual Alerts:</strong> The system provides
              clear sound alarms and LED indicators, making it easy for
              staff to identify and respond quickly to threats without
              disrupting passenger flow.
            </li>
            <li>
              <strong>High Throughput Screening:</strong> Built to handle
              heavy traffic, the detector ensures that thousands of people
              can be screened efficiently each day without compromising
              accuracy.
            </li>
            <li>
              <strong>User-Friendly Operation:</strong> With its simple
              interface, plug-and-play installation, and reliable
              performance, security staff can operate the system without
              extensive training.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Applications</h2>
          <ul>
            <li>
              <strong>Metro & Railway Stations:</strong> Handle peak-hour
              rush and minimize ticket fraud with faster entry checks.
            </li>
            <li>
              <strong>Airports:</strong> Improve passenger screening at
              security gates and boarding zones.
            </li>
            <li>
              <strong>Stadiums & Sports Arenas:</strong> Manage large crowds
              during cricket, football, and other sporting events safely.
            </li>
            <li>
              <strong>Schools, Colleges & Universities:</strong> Ensure the
              safety of students and staff by preventing unauthorized items
              from entering campuses.
            </li>
            <li>
              <strong>Government Buildings & Corporate Offices:</strong> Add
              an extra layer of security for sensitive areas.
            </li>
            <li>
              <strong>Malls & Events:</strong> Manage festive or sales rush
              by preventing unauthorized access and ensuring safe shopping
              experiences.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Benefits of Choosing TimeWatch</h2>
          <ul>
            <li>Precise detection with 8-zone identification</li>
            <li>Smooth people movement with a high-throughput design</li>
            <li>Flexible installation for indoor and outdoor premises</li>
            <li>Reliable and long-lasting security investment</li>
            <li>Backed by TimeWatch’s service and support network</li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Why Businesses Trust TimeWatch</h2>

          <p>
            TimeWatch provides access control and security solutions for high-traffic environments worldwide. With years of expertise, our walk-through metal detectors are built to handle the toughest security challenges while providing a seamless user experience.
          </p>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
