import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const routes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/why-choose-achieve-japan/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why-japan/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/study-in-japan/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/student-visa/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/work-in-japan/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/ssw-program/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/visa-support/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/jlpt-preparation/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/jlpt-n5/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/jft-course-in-bangladesh/", changeFrequency: "monthly", priority: 0.9 },
  { path: "/career-counseling/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/partners/", changeFrequency: "monthly", priority: 0.6 },
  { path: "/career/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/career/april-2027-language-program/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/career/free-japanese-course/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/career/ssw-agriculture/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/career/ssw-caregiver-female/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/career/ssw-aviation-instructor/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/career/niho-event/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/career/pre-departure/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/jobopportunity/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/orientation/", changeFrequency: "monthly", priority: 0.5 },
  { path: "/blog/", changeFrequency: "weekly", priority: 0.8 },
  {
    path: "/blog/how-to-learn-japanese-step-by-step-guide/",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/blog/what-should-bangladeshi-candidates-do-to-get-an-ssw-visa/",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/blog/best-places-to-learn-japanese-in-dhaka/",
    changeFrequency: "monthly",
    priority: 0.7,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
