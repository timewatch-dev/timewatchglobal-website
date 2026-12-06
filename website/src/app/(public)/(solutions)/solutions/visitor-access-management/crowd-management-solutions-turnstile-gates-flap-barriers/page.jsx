import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title: "Crowd Management Solutions | Turnstile Gates & Flap Barriers | TimeWatch",
  description:
    "Ensure safe and efficient crowd flow with TimeWatch Turnstile Gates and Flap Barriers. Suitable for metro stations, airports, schools, stadiums, and events.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/visitor-access-management/crowd-management-solutions-turnstile-gates-flap-barriers",
  },
  openGraph: {
    title: "Crowd Management Solutions | Turnstile Gates & Flap Barriers | TimeWatch",
    description:
      "Ensure safe and efficient crowd flow with TimeWatch Turnstile Gates and Flap Barriers. Suitable for metro stations, airports, schools, stadiums, and events.",
    url: "https://www.timewatchglobal.com/solutions/visitor-access-management/crowd-management-solutions-turnstile-gates-flap-barriers",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/crowd.png",
        width: 1200,
        height: 630,
        alt: "Crowd Management Solutions: Turnstile Gates & Flap Barriers | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const relatedPages = [
  {
    href: "/solutions/visitor-access-management/what-is-a-visitor-management-system",
    tag: "Solution",
    label: "What Is a Visitor Management System?",
  },
  {
    href: "/solutions/security-screening-solutions/access-control-system-terminals",
    tag: "Solution",
    label: "Access Control System Terminals",
  },
  {
    href: "/how-does-a-turnstile-system-work",
    tag: "Guide",
    label: "How Does a Turnstile System Work?",
  },
  {
    href: "/how-does-a-flap-barrier-gate-work",
    tag: "Guide",
    label: "How Does a Flap Barrier Gate Work?",
  },
  {
    href: "/how-does-a-tripod-turnstile-work",
    tag: "Guide",
    label: "How Does a Tripod Turnstile Work?",
  },
  {
    href: "/products",
    tag: "Product range",
    label: "All Products",
  },
];

export default function CrowdManagementSolutionsTurnstileGatesFlapBarriers() {
  const faqs = [
    {
      question: "How do flap barriers and turnstiles help in crowd management?",
      answer:
        "They regulate foot traffic, prevent unauthorized access, and ensure smooth entry and exit in high-footfall areas like metros, airports, and stadiums.",
    },
    {
      question: "Can these systems integrate with biometric and RFID?",
      answer:
        "Yes, they seamlessly integrate with RFID cards, QR codes, and biometric devices for faster, more secure access.",
    },
    {
      question: "Are they suitable for outdoor locations like stadiums?",
      answer:
        "Absolutely. Our barriers are weather-resistant and designed for stadiums, malls, and outdoor events with heavy crowds.",
    },
    {
      question: "Do corporate offices also use flap barriers?",
      answer:
        "Yes, many IT parks and corporate hubs use turnstile gates to secure entry points and manage staff access.",
    },
    {
      question: "Can these solutions reduce ticket fraud in metros and events?",
      answer:
        "Yes, integrating with QR and RFID-based ticketing systems helps minimize ticket fraud and unauthorized entry.",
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
        heroSrc="/images/solutions/crowd.png"
        heroAlt="Crowd Management Solutions: Turnstile Gates and Flap Barriers"
        title="Crowd Management Solutions: Turnstile Gates and Flap Barriers"
        intro="Metros, railways, airports, schools, and public events handle thousands of people every day. Controlling crowd flow is essential for both safety and efficiency. Unmanaged entry points can lead to delays, revenue loss, and security risks."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/entrance.jpg"
              alt="Consulting Hero"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>Introduction</h2>

          <p>
            TimeWatch provides Crowd Management Solutions with Turnstile
            Gates and Flap Barriers, built to handle high-traffic conditions
            at busy facilities worldwide. These solutions ensure smooth
            movement, prevent unauthorised entry, and enhance overall safety.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Key Features</h2>
          <ul>
            <li>
              <strong>Turnstile Gates for Controlled Entry: </strong>{" "}
              Turnstile gates allow only one person per entry, preventing
              tailgating and unauthorized access. They integrate with
              biometric systems, RFID, or QR codes for secure and verified
              access.
            </li>
            <li>
              <strong>Flap Barriers for High-Traffic Zones: </strong> Flap
              barriers are designed for metro stations, airports, schools,
              and stadiums, where thousands of commuters move daily. They
              ensure fast and seamless access while preventing misuse.
            </li>
            <li>
              <strong>Biometric & RFID Integration: </strong> Integrated
              with face recognition, fingerprint scanners, RFID cards, or
              mobile QR passes, these systems ensure that only verified
              users can enter.
            </li>
            <li>
              <strong>Heavy-Duty & Durable Design: </strong> Made with
              stainless steel and advanced motors, our gates and barriers
              can withstand continuous use in high-traffic environments.
            </li>
            <li>
              <strong>Centralized Monitoring & Reporting: </strong> Facility
              managers can monitor entry data in real-time and manage
              multiple entry points through a single dashboard.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Where Our Crowd Management Solutions Are Used</h2>

          <ul>
            <li>
              <strong>Metro & Railway Stations:</strong> Metro and railway
              stations see large numbers of passengers daily. Flap barriers
              and turnstiles help regulate passenger entry during peak hours,
              prevent overcrowding, and reduce ticket fraud by integrating
              with RFID or QR-based ticketing systems. They ensure safe,
              efficient, and reliable movement for daily commuters.
            </li>
            <li>
              <strong>Airports:</strong>
              Airports handle continuous passenger flow across multiple
              checkpoints. Turnstile gates streamline security, immigration,
              and boarding processes, ensuring only authorized passengers
              enter restricted zones. With biometric or QR scanning,
              airports can reduce congestion, enhance operational
              efficiency, and improve overall passenger safety.
            </li>
            <li>
              <strong>Schools, Colleges & Universities:</strong>Educational
              institutions require secure access for students, staff, and
              visitors. Flap barriers prevent unauthorized entry, while
              biometric or ID card integration keeps accurate records. This
              reduces trespassing risks, ensures student safety, and aligns
              with modern institutional security standards.
            </li>
            <li>
              <strong>Stadiums & Sports Arenas:</strong> Large sporting and
              entertainment events attract tens of thousands of fans. Flap
              barriers and turnstiles help control entry gates, validate
              tickets, and prevent unauthorised access. They ensure smooth
              crowd movement and safe entry and exit.
            </li>
            <li>
              <strong>Corporate Offices & IT Parks :</strong> Large
              workplaces with thousands of employees and visitors daily
              require automated access management. Turnstile gates allow
              seamless entry through RFID, biometric, or QR, while
              preventing tailgating. This improves security, reduces manual
              checks, and maintains detailed logs for audits and compliance.
            </li>
            <li>
              <strong>Shopping Malls & Events:</strong> Shopping malls,
              exhibitions, and cultural events face heavy visitor rush during
              weekends and peak periods. Flap barriers regulate visitor flow,
              reduce security risks, and prevent overcrowding. This ensures
              a safe, enjoyable experience for customers and event attendees.
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
