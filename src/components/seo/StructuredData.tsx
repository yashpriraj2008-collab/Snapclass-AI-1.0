/**
 * JSON-LD structured data for SnapClass AI
 * Helps Google understand the organization, website, and FAQs
 * Optimizes for rich search results and E-E-A-T signals
 */

const ORGANIZATION = {
  "@type": "Organization",
  "@id": "https://snapclass.ai/#organization",
  name: "SnapClass AI",
  alternateName: "SnapClass",
  url: "https://snapclass.ai",
  logo: {
    "@type": "ImageObject",
    url: "https://snapclass.ai/icon-512.png",
    width: 512,
    height: 512,
  },
  description:
    "AI-powered school and coaching management platform with face-recognition attendance, real-time dashboards, and multi-tenant institute system.",
  foundingDate: "2024",
  founders: [{ "@type": "Person", name: "Yash Praj" }],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressRegion: "Maharashtra",
    addressLocality: "Mumbai",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "support@snapclass.ai",
    availableLanguage: ["English", "Hindi", "Marathi"],
  },
  sameAs: [
    "https://twitter.com/snapclassai",
    "https://linkedin.com/company/snapclassai",
    "https://github.com/snapclassai",
  ],
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": "https://snapclass.ai/#website",
  url: "https://snapclass.ai",
  name: "SnapClass AI",
  publisher: { "@id": "https://snapclass.ai/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://snapclass.ai/?q={search_term_string}",
    },
    query: "required name=search_term_string",
  },
};

const EDUCATION_ORGANIZATION = {
  "@type": "EducationalOrganization",
  "@id": "https://snapclass.ai/#edorg",
  name: "SnapClass AI",
  description:
    "Modern operating system for schools and coaching institutes. AI attendance, real-time dashboards, multi-tenant billing.",
  url: "https://snapclass.ai",
  logo: "https://snapclass.ai/icon-512.png",
};

const FAQS = [
  {
    "@type": "Question",
    name: "How does AI face recognition attendance work?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Students walk into class and the teacher opens the AI Attendance tab on any device with a camera. SnapClass AI processes faces locally on-device for privacy, matches them against enrolled embeddings in under 1 second, and marks attendance in real-time. No student needs to touch any device.",
    },
  },
  {
    "@type": "Question",
    name: "Is student biometric data secure?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. Face embeddings (not raw images) are stored encrypted in Supabase with row-level security. Only the student's own account and their institute's authorised admins can read them. Embeddings are never shared across institutes and can be deleted on request.",
    },
  },
  {
    "@type": "Question",
    name: "Can I use SnapClass AI across multiple branches?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. The Scale plan supports multi-branch dashboards with per-branch admins, unified reporting, and centralised billing. Each branch gets its own isolated tenant while the founder/owner sees aggregated metrics across all branches.",
    },
  },
  {
    "@type": "Question",
    name: "What happens if internet goes down?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "The teacher app caches the day's roster locally and syncs attendance the moment connectivity returns. AI attendance requires internet for the initial face match but can fall back to manual marking in offline mode.",
    },
  },
  {
    "@type": "Question",
    name: "Do you support Razorpay for payments?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. Subscriptions are billed via Razorpay with auto-retry on failed payments, UPI/card/net-banking support, GST invoices, and proration on plan changes. Founders can view MRR, churn, and outstanding dues in real-time.",
    },
  },
  {
    "@type": "Question",
    name: "How long does onboarding take?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "A typical 500-student institute goes live in under 2 hours: 15 minutes for admin setup, 30 minutes for student/teacher CSV upload, 30 minutes for face enrollment, and the rest for training. Our team assists over Zoom for Growth and Scale plans.",
    },
  },
  {
    "@type": "Question",
    name: "Can parents view attendance?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes — the parent portal is in early access on the Growth plan and generally available on Scale. Parents get a mobile-friendly dashboard showing their child's daily attendance, subject-wise performance, and instant alerts for absences.",
    },
  },
  {
    "@type": "Question",
    name: "Do you offer a free trial?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Every plan starts with a 14-day free trial — no credit card required. You can invite teachers, enroll students, set up classes, and try both manual and AI attendance end-to-end before paying.",
    },
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS,
};

const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://snapclass.ai" },
    { "@type": "ListItem", position: 2, name: "Features", item: "https://snapclass.ai/#features" },
    { "@type": "ListItem", position: 3, name: "Pricing", item: "https://snapclass.ai/#pricing" },
    { "@type": "ListItem", position: 4, name: "FAQ", item: "https://snapclass.ai/#faq" },
  ],
};

const COMBINED_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [ORGANIZATION, WEBSITE, EDUCATION_ORGANIZATION],
};

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COMBINED_GRAPH) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB) }}
      />
    </>
  );
}
