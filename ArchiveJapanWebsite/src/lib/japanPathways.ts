/** Images for Study / Work pathway pages (public/). */
export const JAPAN_PATHWAY_IMAGES = {
  study: {
    card: "/education/Keio_University.webp",
    detail: [
      "/education/happy-student-with-graduation-hat-diploma-grey.webp",
      "/education/close-up-pupils-doing-japanese-calligraphy-called-shodo.webp",
      "/education/man-practicing-japanese-handwriting-with-brush.webp",
    ],
  },
  work: {
    card: "/careers/asian-business-people-city-working-together.webp",
    detail: [
      "/education/learning-programming-language.webp",
      "/careers/asian-businessmen-businesswomen-meeting-brainstorming-ideas-about-creative-web-design-planning-application-developing-template-layout-mobile-phone-project-working-together-small-office.webp",
      "/careers/portrait-business-people-worker-team-outside.webp",
    ],
  },
} as const;

export type JapanPathwayKey = keyof typeof JAPAN_PATHWAY_IMAGES;
