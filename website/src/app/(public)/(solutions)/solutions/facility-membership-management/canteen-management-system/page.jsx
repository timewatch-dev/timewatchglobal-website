import Image from "next/image";
import SolutionShell from "@/components/solutions/SolutionShell";
import { SolutionCard, SolutionMedia } from "@/components/solutions/SolutionBlocks";
import SolutionFaq from "@/components/solutions/SolutionFaq";
export const metadata = {
  title:
    "Canteen Management System | Employee Dining Automation | TimeWatch",
  description:
    "Automate canteen operations with biometric meal access, RFID, cashless dining, and real-time reports. Suitable for corporates, factories, hospitals, and universities.",
  alternates: {
    canonical:
      "https://www.timewatchglobal.com/solutions/facility-membership-management/canteen-management-system",
  },
  openGraph: {
    title: "Canteen Management System | Employee Dining Automation | TimeWatch",
    description:
      "Automate canteen operations with biometric meal access, RFID, cashless dining, and real-time reports. Suitable for corporates, factories, hospitals, and universities.",
    url: "https://www.timewatchglobal.com/solutions/facility-membership-management/canteen-management-system",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/solutions/canteen-management-system.png",
        width: 1200,
        height: 630,
        alt: "Canteen Management System | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const relatedPages = [
  {
    href: "/solutions/facility-membership-management/gym-management-solution",
    tag: "Solution",
    label: "Gym Management Solution",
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

export default function CanteenManagementSystem() {
  const faqs = [
    {
      question: "Can the system manage multiple shifts?",
      answer:
        "Yes. The TimeWatch Canteen Management System automatically works with multiple shifts and rosters, so employees on morning, evening, or night duty can access meals fairly and without duplication.",
    },
    {
      question: "Can contractors or visitors use the canteen?",
      answer:
        "Yes. Contractors and visitors can securely use the canteen through prepaid RFID cards or temporary access passes, ensuring transparency and proper billing.",
    },
    {
      question: "Can meal limits be set per employee?",
      answer:
        "Absolutely. You can configure daily or monthly meal limits per employee, which prevents overuse and ensures fair distribution among staff.",
    },
    {
      question: "Does the system help reduce food wastage?",
      answer:
        "Yes. Since it integrates with attendance data, the system predicts meal requirements and avoids over-preparation, helping reduce food wastage and costs.",
    },
    {
      question: "Can the canteen system integrate with payroll?",
      answer:
        "Yes. TimeWatch Canteen Management integrates directly with payroll, making it easy to calculate meal allowances or deductions automatically, saving HR and finance teams valuable time.",
    },
  ];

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }}
      />

      <SolutionShell
        heroSrc="/images/solutions/canteen-management-system.png"
        heroAlt="Canteen Management System"
        title="Canteen Management System for Corporates, Factories, and Institutions"
        intro="Managing canteen operations in a growing organization is not easy. Paper coupons, manual registers, and cash counters often lead to long queues, food wastage, and misuse of facilities."
        related={relatedPages}
      >
        <SolutionCard>
          <SolutionMedia className="h-[260px] md:h-[420px]">
            <Image
              src="/images/solutions/sub/canteen-management.jpg"
              alt="Canteen Management"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </SolutionMedia>

          <h2>
            Transform Employee Dining with Smarter Canteen Management
          </h2>

          <p>
            TimeWatch’s <strong>Canteen Management System</strong> is
            designed for{" "}
            <strong>
              corporates, factories, hospitals, and universities,
            </strong>{" "}
            where thousands of meals are served daily.{" "}
            <strong>
              By combining biometric authentication, RFID cards, cashless
              payments, and real-time reporting,
            </strong>{" "}
            we make dining simple, secure, and efficient for both
            employees and management.
          </p>

          <p>
            Whether it’s a{" "}
            <strong>factory with multiple shifts</strong>, a{" "}
            <strong>university with thousands of students</strong>,
            or a{" "}
            <strong>
              corporate office with multiple cafeterias
            </strong>
            , our system ensures every meal is tracked, fair, and
            hassle-free.
          </p>
        </SolutionCard>

        <SolutionCard>
          <h2>Key Features & Real-World Use Cases</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Touchless & Secure Meal Access:</strong> Employees can
              use face recognition, fingerprint, or RFID cards to collect
              meals without coupons. Only authorised employees can access the
              cafeteria, reducing misuse and improving accountability.
            </li>

            <li>
              <strong>Menu Scheduling & Multi-Shift Support:</strong>{" "}
              Supports 255 menu items and up to 9 meal slots per day
              (breakfast, lunch, dinner, snacks). Factories running 24x7 can
              easily manage different menus for day and night shifts.
            </li>

            <li>
              <strong>Cashless Transactions with Auto Recharge:</strong>{" "}
              Employees pay via prepaid wallet or RFID card, with instant
              auto-recharge. Staff can recharge online and skip queues,
              making lunch breaks faster.
            </li>

            <li>
              <strong>Real-Time Tracking & Reports:</strong> Every
              transaction is recorded with user, time, and item details.
              HR teams can track staff consumption separately from visitor
              meals to ensure transparency.
            </li>

            <li>
              <strong>Smart Food Planning & Waste Reduction:</strong> By
              syncing with attendance data, the system predicts the number
              of meals required daily, helping reduce food wastage through
              attendance-linked forecasting.
            </li>

            <li>
              <strong>Integration with Payroll & HRMS:</strong> Meal
              allowances or deductions can be auto-calculated and synced
              with payroll, saving administration effort.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h3>Where Can It Be Used?</h3>
          <ul>
            <li>
              <strong>
                Corporate Offices & IT Parks
              </strong>{" "}
              - Quick, cashless meals without queues.
            </li>
            <li>
              <strong>Factories & Industrial Units</strong> - Handle
              thousands of meals across rotating shifts.
            </li>
            <li>
              <strong>Schools, Colleges & Universities</strong> - Fair and
              hygienic dining for students and staff.
            </li>
            <li>
              <strong>Hospitals & Clinics</strong> - Ensure 24x7 staff
              canteen availability with controlled access.
            </li>
            <li>
              <strong>Airports & Metro Stations</strong> - Simplify meal
              access for staff across large facilities.
            </li>
            <li>
              <strong>Government Buildings</strong> - Monitor subsidized
              canteen benefits with transparency.
            </li>
          </ul>
        </SolutionCard>

        <SolutionCard>
          <h3>Key Benefits</h3>
          <ul>
            <li>
              <strong>Faster Dining</strong> - Cuts
              waiting time by up to 40%
            </li>
            <li>
              <strong>Zero Misuse</strong> - Only authorized employees can
              redeem meals
            </li>
            <li>
              <strong>Accurate Reports</strong> - Prevents disputes with
              canteen contractors
            </li>
            <li>
              <strong>Reduced Wastage</strong> - Prevents over-preparation and manual errors
            </li>
            <li>
              <strong>Better Employee Satisfaction</strong> - Dining becomes
              smoother, fairer, and more enjoyable
            </li>
          </ul>
        </SolutionCard>

        <SolutionFaq faqs={faqs} />
      </SolutionShell>
    </>
  );
}
