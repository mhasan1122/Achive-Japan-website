/** Images for Study / Work pathway pages (public/). */
export const JAPAN_PATHWAY_IMAGES = {
  study: {
    card: "/education/Keio_University.webp",
    detail: [
      "/education/happy-student-with-graduation-hat-diploma-grey.jpg",
      "/education/close-up-pupils-doing-japanese-calligraphy-called-shodo.jpg",
      "/education/man-practicing-japanese-handwriting-with-brush.jpg",
    ],
  },
  work: {
    card: "/careers/asian-business-people-city-working-together.jpg",
    detail: [
      "/education/learning-programming-language.jpg",
      "/careers/asian-businessmen-businesswomen-meeting-brainstorming-ideas-about-creative-web-design-planning-application-developing-template-layout-mobile-phone-project-working-together-small-office.jpg",
      "/careers/portrait-business-people-worker-team-outside.jpg",
    ],
  },
} as const;

export type JapanPathwayKey = keyof typeof JAPAN_PATHWAY_IMAGES;
