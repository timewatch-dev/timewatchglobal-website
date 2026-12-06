import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title:
    "Access Control Systems & Biometric Terminals | Secure Workplaces | TimeWatch",
  description:
    "Secure workplaces with TimeWatch biometric access control systems. Face, fingerprint, and RFID terminals integrated with HRMS. Suitable for offices, factories, and government facilities.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/security-screening-solutions/access-control-system-terminals",
  },
  openGraph: {
    title: "Access Control Systems & Biometric Terminals | Secure Workplaces | TimeWatch",
    description:
      "Secure workplaces with TimeWatch biometric access control systems. Face, fingerprint, and RFID terminals integrated with HRMS. Suitable for offices, factories, and government facilities.",
    url: "https://www.timewatchglobal.com/solutions/security-screening-solutions/access-control-system-terminals",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/access-control.png",
        width: 1200,
        height: 630,
        alt: "Access Control Systems & Biometric Terminals | TimeWatch",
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
    href: "/solutions/visitor-access-management/crowd-management-solutions-turnstile-gates-flap-barriers",
    tag: "Solution",
    label: "Crowd Management Solutions",
  },
  {
    href: "/how-does-a-turnstile-system-work",
    tag: "Guide",
    label: "How Does a Turnstile System Work?",
  },
  {
    href: "/how-does-a-tripod-turnstile-work",
    tag: "Guide",
    label: "How Does a Tripod Turnstile Work?",
  },
  {
    href: "/how-does-an-attendance-machine-work",
    tag: "Guide",
    label: "How Does an Attendance Machine Work?",
  },
  {
    href: "/products",
    tag: "Product range",
    label: "All Products",
  },
];

export default function AccessControlSystemTerminals() {
  const faqs = [
    {
      question: "What is an access control system?",
      answer:
        "An access control system is a security solution that manages and monitors who can enter or exit a facility or specific zone using biometric or RFID authentication.",
    },
    {
      question: "Can access control integrate with attendance and payroll?",
      answer:
        "Yes, all TimeWatch devices integrate with HRMS and payroll systems, ensuring attendance data flows directly into salary processing.",
    },
    {
      question: "Where can these devices be deployed?",
      answer:
        "TimeWatch access control devices are suitable for workplaces of all types and sizes, including offices, factories, healthcare facilities, and government buildings.",
    },
    {
      question: "What happens if there is a power cut?",
      answer:
        "Most terminals come with built-in battery backup to ensure uninterrupted access control during outages.",
    },
    {
      question: "Can I manage multiple locations with one system?",
      answer:
        "Yes, our cloud-based system allows you to control and monitor access across multiple branches from a single dashboard.",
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
        heroSrc="/images/solutions/access-control.png"
        heroAlt="Consulting Hero"
        title="Access Control Systems & Terminals for Smart Security"
        intro="Managing who enters your premises is no longer about just locking doors. In today’s fast-moving world, organizations need smart access control systems that combine security, convenience, and scalability."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/access-control.jpg"
              alt="Consulting Hero"
              fill
              sizes="100"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>Smarter Access Control for Secure Workplaces</h2>
          <p>
            Managing who enters your premises is no longer about just
            locking doors. In today’s fast-moving world, organizations need
            smart access control systems that combine security, convenience,
            and scalability.
          </p>

          <p>
            At TimeWatch, we provide a wide range of biometric access
            control terminals - including face recognition, fingerprint,
            RFID, palm vein, and password-based solutions - designed for
            businesses of all sizes. Our access control solutions ensure
            only the right people enter the right zones, across offices,
            factories, and government facilities worldwide.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Why Choose TimeWatch Access Control Systems?</h2>
          {/* <p>
            <strong>
              Our solutions go beyond just granting entry - they create a
              complete security ecosystem:
            </strong>
          </p> */}
          <ol>
            <li>
              <strong>Multi-Authentication Options</strong>
              <br />
              Face, fingerprint, palm recognition, RFID card, and password -
              choose the method best suited for your workforce and facility.
            </li>
            <li>
              <strong>Real-Time Monitoring</strong>
              <br />
              Admins can track entries and exits across locations from a
              single dashboard, reducing manual security checks.
            </li>
            <li>
              <strong>Scalable for Multi-Location Enterprises</strong>
              <br />
              Manage multiple offices and factories under one integrated system, from anywhere.
            </li>
            <li>
              <strong>Seamless HRMS & Payroll Integration</strong>
              <br />
              Attendance data from terminals syncs directly with TimeWatch
              HRMS, simplifying payroll and compliance.
            </li>
            <li>
              <strong>Role-Based Access Control</strong>
              <br />
              Define who can access server rooms, R&D labs, or restricted
              areas. Perfect for IT parks, data centers, hospitals, and
              government offices.
            </li>
            <li>
              <strong>Cloud & Mobile Connectivity</strong>
              <br />
              Monitor and manage access from anywhere.
            </li>
          </ol>
        </SolutionCard>

        <SolutionCard>
          <h2>Applications of Access Control Systems</h2>

          <ul>
            <li>
              <strong>Corporate Offices & IT Parks</strong> - Secure entry
              for employees and manage visitor access.
            </li>
            <li>
              <strong>Factories & Manufacturing Units</strong> - Restrict
              access to high-risk areas like machinery floors.
            </li>
            <li>
              <strong>Healthcare & Laboratories</strong> - Ensure only
              authorized staff enter sensitive areas like labs, ICUs, and
              pharma zones.
            </li>
            <li>
              <strong>Government & Defense Buildings</strong> - Enhanced
              security with multi-layer authentication.
            </li>
            <li>
              <strong>Educational Institutions</strong> - Controlled access
              to hostels, libraries, and labs.
            </li>
            <li>
              <strong>Airports & Transport Hubs</strong> - Secure staff
              entry at gates, terminals, and logistics zones.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Explore Our Access Terminals</h2>
          <p>
            <strong>
              We offer a wide range of biometric and card-based terminals to
              suit every requirement:
            </strong>
          </p>
          <ul>
            <li>BIO-1SE Face Recognition Terminal</li>
            <li>ATF-305SE Multi-Modal Biometric Device</li>
            <li>TrueFace Series (2000, 6000, 50)</li>
            <li>AI-Face4G Handheld Device</li>
          </ul>
          <p>
            Each terminal is designed for workplaces that require fast, reliable, and compliant access systems.
          </p>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
