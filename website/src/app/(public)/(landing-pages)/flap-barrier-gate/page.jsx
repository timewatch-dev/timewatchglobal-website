import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Flap Barrier Gate | Speed Lane Entrance Control | TimeWatch",
  description:
    "TimeWatch flap barrier gates provide fast, reliable pedestrian access control for offices, metro stations, airports, and corporate campuses. Biometric and card-reader integration available.",
  alternates: {
    canonical: "https://www.timewatchglobal.com/flap-barrier-gate",
  },
  openGraph: {
    title: "Flap Barrier Gate | Speed Lane Entrance Control | TimeWatch",
    description:
      "TimeWatch flap barrier gates provide fast, reliable pedestrian access control for offices, metro stations, airports, and corporate campuses.",
    url: "https://www.timewatchglobal.com/flap-barrier-gate",
    siteName: "TimeWatch",
    images: [
      {
        url: "https://www.timewatchglobal.com/images/how-it-works/flap-barrier-gate-lanes-hero.webp",
        width: 1200,
        height: 630,
        alt: "Flap Barrier Gate | TimeWatch",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
};

const faqs = [
  {
    question: "What is a flap barrier gate?",
    answer:
      "A flap barrier gate is a speed-lane access control device that uses retractable panels to allow or deny pedestrian entry. When a valid credential is presented, the panels fold away; otherwise they remain closed to block unauthorised access.",
  },
  {
    question: "What authentication methods work with a TimeWatch flap barrier?",
    answer:
      "TimeWatch flap barriers integrate with RFID cards, QR codes, face recognition terminals, fingerprint readers, and mobile credentials via the TimeWatch app.",
  },
  {
    question: "How fast does a flap barrier process pedestrians?",
    answer:
      "Flap barriers are designed for high-throughput environments. Each lane can process multiple authorised users per minute, making them well suited to busy lobbies, transit hubs, and shift-change queues.",
  },
  {
    question: "Can flap barriers be used outdoors?",
    answer:
      "TimeWatch offers both indoor and weatherproof outdoor models. Outdoor units are built with IP-rated enclosures and stainless-steel bodies to resist dust, moisture, and temperature variation.",
  },
  {
    question: "Do flap barriers support bidirectional access?",
    answer:
      "Yes. Each lane can be configured for entry-only, exit-only, or bidirectional traffic, depending on the site layout and security policy.",
  },
  {
    question: "What happens during a power failure?",
    answer:
      "TimeWatch flap barriers include a fail-safe or fail-secure option. In fail-safe mode the panels open automatically for safe evacuation; in fail-secure mode they remain closed until power is restored.",
  },
];

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "TimeWatch Flap Barrier Gate",
  description:
    "High-throughput flap barrier gate for pedestrian access control in offices, transit stations, airports, and corporate campuses. Integrates with biometric and card-based readers.",
  brand: { "@type": "Brand", name: "TimeWatch" },
  manufacturer: { "@type": "Organization", name: "TimeWatch" },
  category: "Entrance Control / Speed Lane Gate",
  url: "https://www.timewatchglobal.com/flap-barrier-gate",
  image: "https://www.timewatchglobal.com/images/how-it-works/flap-barrier-gate-lanes-hero.webp",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    seller: { "@type": "Organization", name: "TimeWatch" },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const specs = [
  { label: "Body material", value: "304 stainless steel" },
  { label: "Panel material", value: "Tempered glass or acrylic" },
  { label: "Communication", value: "Wiegand 26/34, RS-485, TCP/IP" },
  { label: "Power supply", value: "100–240 V AC, 50/60 Hz" },
  { label: "Operating temperature", value: "-10 °C to +60 °C" },
  { label: "Protection rating", value: "IP54 (IP65 for outdoor models)" },
  { label: "Traffic direction", value: "Single or bidirectional (configurable)" },
  { label: "Fail-safe mode", value: "Fail-open or fail-secure (selectable)" },
];

export default function FlapBarrierGatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div>
        {/* Hero */}
        <section className="bg-gray-950 py-14 text-white md:py-20">
          <div className="container max-w-7xl px-4">
            <div className="mb-4 flex items-center space-x-2">
              <span className="h-0.5 w-5 bg-[#d63438]"></span>
              <span className="font-semibold text-[#ff6b6f]">Entrance Control</span>
            </div>
            <h1 className="mb-4 max-w-3xl text-3xl font-bold md:text-5xl">
              Flap Barrier Gate
            </h1>
            <p className="max-w-2xl text-gray-300 text-lg">
              Fast, reliable pedestrian access control for offices, transit hubs,
              airports, and corporate campuses.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#d63438] px-6 py-3 font-semibold text-white hover:bg-[#b82c30] transition-colors"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-gray-900 transition-colors"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>

        {/* What is a flap barrier */}
        <section className="py-16 bg-white">
          <div className="container max-w-7xl px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[#6d6f72] mb-6">
                  What is a Flap Barrier Gate?
                </h2>
                <p className="text-gray-600 mb-4">
                  A flap barrier gate is a speed-lane access control terminal
                  that uses retractable wings to manage pedestrian flow. When an
                  authorised credential is presented: an RFID card, a biometric
                  scan, or a QR code. The wings fold away and the lane opens.
                  Unauthorised attempts are blocked silently, with an alarm
                  triggered if the barrier is forced.
                </p>
                <p className="text-gray-600 mb-4">
                  Compared with full-height turnstiles, flap barriers offer a
                  wider opening and faster throughput, making them the preferred
                  choice for lobbies, metro concourses, office buildings, and
                  co-working spaces where both security and visitor experience
                  matter.
                </p>
                <p className="text-gray-600">
                  TimeWatch flap barriers connect to our face recognition
                  terminals, fingerprint readers, and cloud attendance software,
                  giving you a unified record of who entered your premises and
                  when.
                </p>
              </div>
              <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden bg-gray-100">
                <Image
                  src="/images/solutions/entrance-system-home.jpg"
                  alt="TimeWatch Flap Barrier Gate installation"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Key features */}
        <section className="py-16 bg-gray-50">
          <div className="container max-w-7xl px-4">
            <h2 className="text-3xl font-bold text-[#6d6f72] mb-10 text-center">
              Key Features
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "High throughput",
                  body: "Retractable wings open and close quickly, keeping queues moving even during peak hours.",
                },
                {
                  title: "Wide lane options",
                  body: "Standard and wide-body lanes accommodate standard pedestrians, luggage, and wheelchair users.",
                },
                {
                  title: "Multi-credential support",
                  body: "Works with RFID cards, QR codes, face recognition, fingerprint readers, and mobile credentials.",
                },
                {
                  title: "Anti-tailgating detection",
                  body: "Infrared sensors detect unauthorised follower entry and trigger an alarm or close the wings.",
                },
                {
                  title: "Stainless-steel body",
                  body: "304-grade brushed stainless steel withstands heavy daily use in commercial and public environments.",
                },
                {
                  title: "Fail-safe & fail-secure",
                  body: "Wings open automatically on power failure for safe evacuation, or stay closed if the site requires it.",
                },
              ].map((f, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100"
                >
                  <h3 className="font-semibold text-[#6d6f72] mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Where it is used */}
        <section className="py-16 bg-white">
          <div className="container max-w-7xl px-4">
            <h2 className="text-3xl font-bold text-[#6d6f72] mb-8">
              Where Flap Barriers Are Used
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4 text-gray-600 list-none">
              {[
                "Corporate offices and technology parks",
                "Metro stations and railway concourses",
                "International airports and domestic terminals",
                "University campuses and libraries",
                "Hospitals and healthcare facilities",
                "Data centres and secure server rooms",
                "Co-working spaces and business centres",
                "Shopping centres and retail complexes",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-[#d63438]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Technical specifications */}
        <section className="py-16 bg-gray-50">
          <div className="container max-w-7xl px-4">
            <h2 className="text-3xl font-bold text-[#6d6f72] mb-8">
              Technical Specifications
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3 text-left font-semibold text-[#6d6f72]">
                      Parameter
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-[#6d6f72]">
                      Specification
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map((row, i) => (
                    <tr
                      key={i}
                      className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="px-6 py-3 font-medium text-[#6d6f72]">
                        {row.label}
                      </td>
                      <td className="px-6 py-3 text-gray-600">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Exact specifications vary by model. Contact the TimeWatch team for
              a datasheet or to discuss your site requirements.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="container max-w-4xl px-4">
            <h2 className="text-3xl font-bold text-[#6d6f72] mb-10 text-center">
              Frequently Asked Questions
            </h2>
            <dl className="space-y-6">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-gray-200 p-6"
                >
                  <dt className="font-semibold text-[#6d6f72] mb-2">
                    {faq.question}
                  </dt>
                  <dd className="text-gray-600">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-[#d63438] to-[#b82c30] text-white text-center">
          <div className="container max-w-3xl px-4">
            <h2 className="text-3xl font-bold mb-4">
              Interested in a Flap Barrier Solution?
            </h2>
            <p className="text-white/90 mb-8">
              Our team can help you choose the right model and integration for
              your site.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-[#d63438] hover:bg-gray-100 transition-colors"
            >
              Contact Us
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* Related links */}
        <section className="py-12 bg-gray-50">
          <div className="container max-w-7xl px-4">
            <h2 className="text-xl font-bold text-[#6d6f72] mb-6">
              Related Pages
            </h2>
            <div className="flex flex-wrap gap-3">
              {[
                {
                  href: "/how-does-a-flap-barrier-gate-work",
                  label: "How Does a Flap Barrier Gate Work?",
                },
                {
                  href: "/solutions/visitor-access-management/crowd-management-solutions-turnstile-gates-flap-barriers",
                  label: "Crowd Management Solutions",
                },
                {
                  href: "/how-does-a-turnstile-system-work",
                  label: "How Does a Turnstile System Work?",
                },
                { href: "/products", label: "All Products" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-[#6d6f72] hover:border-[#d63438] hover:text-[#d63438] transition-colors"
                >
                  {link.label}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
