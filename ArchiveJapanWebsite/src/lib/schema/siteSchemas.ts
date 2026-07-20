import { DHAKA_PHONE_TEL } from "@/lib/contact";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const dhakaPostalAddress = {
  "@type": "PostalAddress" as const,
  streetAddress: "House # 11, Banasree Main Rd",
  addressLocality: "Dhaka",
  postalCode: "1219",
  addressCountry: "BD",
};

export const dhakaCampusPlace = {
  "@type": "Place" as const,
  name: "Achieve Japan Dhaka Campus",
  address: dhakaPostalAddress,
};

/** Site-wide schemas — safe on every page */
export function getSiteSchemas(): Record<string, unknown>[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: "Achieve Japan SSW",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo.png`,
      image: `${SITE_URL}/brand/logo.png`,
      description: SITE_DESCRIPTION,
      email: "info@achievejapan.com",
      telephone: DHAKA_PHONE_TEL,
      foundingDate: "1989",
      sameAs: ["https://www.facebook.com/Achieve-Japan-104489312167770/"],
      address: dhakaPostalAddress,
      areaServed: { "@type": "Country", name: "Bangladesh" },
      knowsAbout: [
        "Japanese language training",
        "JLPT preparation",
        "SSW visa",
        "Study in Japan",
        "Work in Japan",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: ["en", "bn", "ja"],
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME,
      image: `${SITE_URL}/brand/logo.png`,
      url: SITE_URL,
      telephone: DHAKA_PHONE_TEL,
      email: "info@achievejapan.com",
      priceRange: "$$",
      address: dhakaPostalAddress,
      geo: {
        "@type": "GeoCoordinates",
        latitude: 23.7615,
        longitude: 90.4339,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Saturday",
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
          ],
          opens: "10:00",
          closes: "18:00",
        },
      ],
      parentOrganization: { "@id": ORGANIZATION_ID },
    },
  ];
}
