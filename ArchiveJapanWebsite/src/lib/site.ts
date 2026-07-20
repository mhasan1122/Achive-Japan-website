/** Canonical production URL — used for sitemap, robots, Open Graph, and Schema.org */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://achievejapanssw.com";

export const SITE_NAME = "Achieve Japan";

export const SITE_DESCRIPTION =
  "Build your future in Japan with Achieve Japan. 37+ years of excellence in Japanese language training (JLPT N5-N2), SSW Visa support, job placement, and study abroad consultancy.";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
