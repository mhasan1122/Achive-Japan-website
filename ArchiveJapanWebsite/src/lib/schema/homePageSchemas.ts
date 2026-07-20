import { homeSeo } from "@/content/seoHome";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  dhakaCampusPlace,
} from "@/lib/schema/siteSchemas";

const courses = [
  {
    id: "jlpt-n5-n4",
    name: "JLPT N5–N4 Beginner Japanese Course",
    description:
      "Beginner Japanese language course covering hiragana, katakana, core grammar, vocabulary, and conversation for JLPT N5 and N4 certification in Dhaka, Bangladesh.",
    duration: "P6M",
    level: "Beginner",
  },
  {
    id: "jlpt-n3-n2",
    name: "JLPT N3–N2 Advanced Japanese Course",
    description:
      "Advanced Japanese course with business communication, kanji, reading comprehension, and interview-ready speaking for JLPT N3 and N2 levels.",
    duration: "P12M",
    level: "Advanced",
  },
  {
    id: "ssw-training",
    name: "SSW Specified Skilled Worker Training",
    description:
      "Specified Skilled Worker (SSW) preparation including Japanese language, skill-test readiness, JFT-Basic support, and visa documentation guidance for work in Japan.",
    duration: "P4M",
    level: "Intermediate",
  },
  {
    id: "jft-basic",
    name: "JFT A2 / JFT-Basic Preparation Course",
    description:
      "Exam-focused Japanese course preparing candidates for JFT A2 and JFT-Basic tests required for work visas and workplace communication in Japan.",
    duration: "P4M",
    level: "Beginner",
  },
  {
    id: "student-visa",
    name: "Study in Japan & Student Visa Consultancy",
    description:
      "Consultancy for language-school selection, student visa planning, COE guidance, and pre-departure orientation for Bangladeshi students going to Japan.",
    duration: "P1Y",
    level: "All levels",
  },
];

export function getHomePageSchemas(): Record<string, unknown>[] {
  const courseSchemas = courses.map((course) => ({
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${SITE_URL}/#course-${course.id}`,
    name: course.name,
    description: course.description,
    provider: { "@id": ORGANIZATION_ID },
    inLanguage: "ja",
    availableLanguage: ["English", "Bengali", "Japanese"],
    educationalLevel: course.level,
    timeRequired: course.duration,
    teaches: "Japanese language and Japan pathway preparation",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "https://schema.org/OfflineAttendance",
      courseWorkload: course.duration,
      location: dhakaCampusPlace,
      instructor: {
        "@type": "Organization",
        name: SITE_NAME,
      },
    },
    offers: {
      "@type": "Offer",
      category: "Japanese Language Training",
      availability: "https://schema.org/InStock",
      url: SITE_URL,
    },
  }));

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: `${SITE_NAME} | Japanese Language Training & SSW Visa Consultancy`,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": WEBSITE_ID },
      about: {
        "@type": "Thing",
        name: "Japanese language courses and pathways to study or work in Japan from Bangladesh",
      },
      mainEntity: { "@id": ORGANIZATION_ID },
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Achieve Japan Japanese Language Courses",
      description:
        "Japanese language and Japan pathway courses offered at Achieve Japan, Dhaka.",
      itemListElement: courses.map((course, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": `${SITE_URL}/#course-${course.id}` },
      })),
    },
    ...courseSchemas,
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to Go to Japan from Bangladesh with Achieve Japan",
      description:
        "A step-by-step pathway from Japanese language training in Dhaka to studying or working in Japan, including JLPT preparation, SSW visa support, and departure guidance.",
      totalTime: "P1Y",
      step: homeSeo.journeySteps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.text,
        url: `${SITE_URL}/#learn-more`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: homeSeo.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ];
}
