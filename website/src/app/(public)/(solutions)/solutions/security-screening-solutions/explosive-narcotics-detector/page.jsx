import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title:
    "TW-NE200 Explosive & Narcotics Detector | Portable Trace Scanner | TimeWatch",
  description:
    "The TW-NE200 portable detector identifies explosives and narcotics using ion mobility spectrometry. Fast, accurate, and lightweight. Delivers results within 3 seconds.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/security-screening-solutions/explosive-narcotics-detector",
  },
  openGraph: {
    title: "TW-NE200 Explosive & Narcotics Detector | Portable Trace Scanner | TimeWatch",
    description:
      "The TW-NE200 portable detector identifies explosives and narcotics using ion mobility spectrometry. Fast, accurate, and lightweight. Delivers results within 3 seconds.",
    url: "https://www.timewatchglobal.com/solutions/security-screening-solutions/explosive-narcotics-detector",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/narcotics.jpg",
        width: 1200,
        height: 630,
        alt: "TW-NE200 Explosive & Narcotics Detector | TimeWatch",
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
    href: "/solutions/inspection-detection-solutions/advanced-x-ray-baggage-screening",
    tag: "Solution",
    label: "Advanced X-Ray Baggage Screening",
  },
  {
    href: "/solutions/inspection-detection-solutions/walk-through-metal-detector",
    tag: "Solution",
    label: "Walk-Through Metal Detector",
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

export default function ExplosiveNarcoticsDetector() {
  const faqs = [
    {
      question: "What substances can TW-NE200 detect?",
      answer:
        "It detects a wide range of explosives such as TNT, RDX, PETN, C4, and Semtex, as well as narcotics including cocaine, heroin, methamphetamine, cannabis, LSD, and more.",
    },
    {
      question: "How fast does it provide results?",
      answer:
        "The TW-NE200 provides results in three seconds or less, making it ideal for high-traffic checkpoints.",
    },
    {
      question: "Is it portable and easy to use?",
      answer:
        "Yes. The device is compact, lightweight, and designed for simple wipe-based sampling without direct contact with threats.",
    },
    {
      question: "What is the accuracy rate of TW-NE200?",
      answer: "The accuracy rate is above 99% with less than 1% false alarms.",
    },
    {
      question: "Can the device store data for records?",
      answer:
        "Yes. It supports real-time storage of over one million results with retrieval and export options.",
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
        heroSrc="/images/solutions/narcotics.jpg"
        heroAlt="Consulting Hero"
        title="TW-NE200 - Portable Explosive & Narcotics Trace & Vapour Detector"
        intro="Security checkpoints today demand fast and accurate detection of threats. The TW-NE200 is a high-performance portable trace and vapour detector designed to identify a wide range of explosives and narcotics with precision."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/narcotics-breaf.jpg"
              alt="Consulting Hero"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>Key Benefits of TW-NE200</h2>

          <h3>(1) Dual-Mode Detection</h3>
          <p>
            The TW-NE200 combines two modes in one device-explosives and
            narcotics detection-ensuring complete coverage.
          </p>

          <h3>(2) Rapid Results</h3>
          <p>
            Provides test results in three seconds or less, improving
            security screening efficiency.
          </p>

          <h3>(3) High Accuracy and Low False Alarms</h3>
          <p>
            With an accuracy rate above 99% and a false alarm rate of less
            than 1%, it delivers dependable results.
          </p>
          <h3>(4) Safe and Simple Sampling</h3>
          <p>
            Operators can collect trace particles using wipe samples without
            directly handling suspicious materials.
          </p>

          <h3>(5) Portable and Easy to Operate</h3>
          <p>
            Compact dimensions and lightweight build allow for quick
            deployment in the field.
          </p>
          <h3>(6) Smart Functions</h3>
          <p>
            Features include automatic calibration and cleaning, remote
            monitoring, fault diagnosis, and large-capacity data storage.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Technical Specifications</h2>
          <ul>
            <li>Detection Limit: 50pg (cocaine hydrochloride or TNT)</li>
            <li>Accuracy: ≥99%</li>
            <li>False Alarm Rate: 1%</li>
            <li>Analysis Time: ≤3 seconds</li>
            <li>Warm-Up Time: {"<"}5 minutes</li>
            <li>Recovery Time: {"<"}15 seconds</li>
            <li>
              Battery: Lithium battery pack, 14.8V/6700mAh, continuous
              operation ≥3 hours
            </li>
            <li>Display: 5.6-inch full-color TFT touch screen</li>
            <li>Storage Capacity: Over 1 million records</li>
            <li>Dimensions: 290mm × 170mm × 145mm</li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Applications of TW-NE200</h2>
          <ul>
            <li>
              Border Crossings and Customs - Prevent trafficking of drugs
              and illegal substances.
            </li>
            <li>
              Public Venues - Strengthen safety in stadiums, event grounds,
              and transport hubs.
            </li>
            <li>
              Law Enforcement - Aid in suspect screening and evidence
              collection.
            </li>
            <li>
              Military and Defense - Support field operations for rapid
              threat detection.
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
