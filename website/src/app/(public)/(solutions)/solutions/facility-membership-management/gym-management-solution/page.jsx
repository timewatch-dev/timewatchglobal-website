import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";

export const metadata = {
  title: "Gym Management Software | Membership, Billing & Attendance | TimeWatch",
  description:
    "Manage memberships, billing, trainers, and attendance with TimeWatch Gym Management Software. Cloud-based and scalable for fitness centres of all sizes.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/facility-membership-management/gym-management-solution",
  },
  openGraph: {
    title: "Gym Management Software | Membership, Billing & Attendance | TimeWatch",
    description:
      "Manage memberships, billing, trainers, and attendance with TimeWatch Gym Management Software. Cloud-based and scalable for fitness centres of all sizes.",
    url: "https://www.timewatchglobal.com/solutions/facility-membership-management/gym-management-solution",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/Gym-Management-Solution.png",
        width: 1200,
        height: 630,
        alt: "Gym Management Software | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const relatedPages = [
  {
    href: "/solutions/facility-membership-management/canteen-management-system",
    tag: "Solution",
    label: "Canteen Management System",
  },
  {
    href: "/solutions/workforce-hr-solutions/cloud-attendance-payroll-software",
    tag: "Solution",
    label: "Cloud Attendance & Payroll Software",
  },
  {
    href: "/solutions/workforce-hr-solutions/geo-fencing-mobile-punch",
    tag: "Solution",
    label: "Geo-Fencing Mobile Punch",
  },
  {
    href: "/solutions/workforce-hr-solutions/field-staff-tracking-solution",
    tag: "Solution",
    label: "Field Staff Tracking Solution",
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

export default function GymManagementSolution() {
  const faqs = [
    {
      question: "Can members mark attendance using biometrics?",
      answer:
        "Yes, members can check in using face recognition, fingerprint, or QR code, ensuring security and accuracy.",
    },
    {
      question: "Does the software handle billing and renewals?",
      answer:
        "Absolutely. Membership billing, invoicing, and renewal reminders are automated, reducing manual errors.",
    },
    {
      question: "Can I manage multiple branches with this software?",
      answer:
        "Yes, you can manage multiple gyms from a single dashboard.",
    },
    {
      question: "Is the software mobile-friendly?",
      answer:
        "Yes, the system is cloud-based and works on mobile devices, allowing access anytime, anywhere.",
    },
    {
      question: "Is this solution suitable for small gyms?",
      answer:
        "Of course. It is scalable for small gyms and robust enough for large fitness chains.",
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
        heroSrc="/images/solutions/Gym-Management-Solution.png"
        heroAlt="Gym Management Solution"
        title="Gym Management Solution for Modern Fitness Centers"
        intro="Running a gym or fitness center involves more than just managing memberships. You need to track member attendance, manage trainers, handle billing, renewals, and ensure a smooth experience for everyone who walks in. That’s where TimeWatch Gym Management Software makes a difference."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/Gym-Management.jpg"
              alt="Gym Management"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>
            Gym Management Solution
          </h2>

          <p>
            Running a gym or fitness center involves more than just managing
            memberships. You need to track member attendance, manage
            trainers, handle billing, renewals, and ensure a smooth
            experience for everyone who walks in. That’s where{" "}
            <strong>TimeWatch Gym Management Software</strong> makes a
            difference.
          </p>

          <p>
            Whether you run a local gym or a multi-branch fitness chain, our
            solution helps you streamline operations, boost efficiency, and
            improve member satisfaction.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Key Features of Our Gym Management Software</h2>
          <ul>
            <li>
              <strong>Biometric Attendance Tracking</strong>- Ensure secure
              and reliable member and staff check-ins using face
              recognition, fingerprint, or QR code. No more shared cards or
              proxy attendance.
            </li>
            <li>
              <strong>Membership & Billing Automation</strong>- Automate new
              registrations, renewals, and payments. Generate invoices
              instantly and send reminders via email or SMS to ensure
              hassle-free revenue management.
            </li>
            <li>
              <strong>Class & Trainer Scheduling</strong>- Easily create
              schedules for group classes, yoga sessions, Zumba, or personal
              training slots. Members can view and book classes online.
            </li>
            <li>
              <strong>Multi-Branch Management</strong>- Manage multiple gyms
              from one centralised dashboard, ensuring smooth operations
              across all locations.
            </li>
            <li>
              <strong>Custom Access Permissions</strong>- Assign role-based
              access for managers, trainers, and staff, keeping your data
              safe and operations organized.
            </li>
            <li>
              <strong>Cloud-Based & Mobile Friendly</strong>- Access your
              gym data from anywhere-whether at the front desk or on the
              go-with secure cloud hosting and a mobile-friendly dashboard.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Benefits of Gym Management Software</h2>
          <ul>
            <li>
              <strong>Save Time with Automation</strong>- Reduce manual
              paperwork and focus more on growing your gym business. From
              registrations to renewals, everything is handled
              automatically.
            </li>
            <li>
              <strong>Boost Member Retention</strong>- With timely renewal
              reminders, personalized offers, and easy class bookings,
              members stay engaged and loyal.
            </li>
            <li>
              <strong>Enhance Security with Biometrics</strong>- Prevent
              unauthorized entries and proxy attendance. Biometric
              verification ensures only valid members use your facilities.
            </li>
            <li>
              <strong>Increase Revenue Transparency</strong>- With automated
              billing, accurate reports, and real-time dashboards, gym
              owners can track cash flow with complete clarity.
            </li>
            <li>
              <strong>Scalable for Any Size</strong>- Whether you run a
              small gym or a large fitness chain, TimeWatch software adapts
              to your business size.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Use Cases</h2>
          <ul>
            <li>
              <strong>Local Gyms & Fitness Studios</strong>- Automate
              membership management and reduce manual workload.
            </li>
            <li>
              <strong>Yoga & Wellness Centers</strong>- Manage class
              schedules, trainer availability, and recurring memberships.
            </li>
            <li>
              <strong>Large Fitness Chains</strong>- Control multiple
              branches under one centralised system.
            </li>
            <li>
              <strong>Corporate Fitness Programs</strong>- Track employee
              participation and attendance in wellness initiatives.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h2>Why Choose TimeWatch Gym Management Software Over Others?</h2>
          {/* <strong>
            Many gym management tools exist, but most fall short in critical
            areas. Here’s why TimeWatch stands out:
          </strong> */}
          <ul>
            <li>
              <strong>Biometric Integration</strong>- Not just card-based.
              We offer face, fingerprint, and QR check-ins for secure,
              touchless member access.
            </li>
            <li>
              <strong>Centralised Multi-Branch Control</strong>- Manage all
              branches from one dashboard, with real-time visibility across
              locations.
            </li>
            <li>
              <strong>Automated Billing & Renewals</strong>- Generate
              invoices, send reminders, and accept card payments
              automatically.
            </li>
            <li>
              <strong>Member-Centric Features</strong>- Class bookings,
              session tracking, and real-time notifications keep members
              engaged.
            </li>
            <li>
              <strong>Scalable Architecture</strong>- Adaptable for small
              independent gyms and large fitness franchises alike.
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
