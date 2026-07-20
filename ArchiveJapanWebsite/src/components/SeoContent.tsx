import Link from "next/link";
import { homeSeo } from "@/content/seoHome";

function ChevronIcon() {
  return (
    <svg
      className="w-5 h-5 shrink-0 text-white/50 transition-transform duration-300 group-open:rotate-180 group-open:text-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

/** Server-rendered SEO section — all text stays in HTML for crawlers and text/HTML ratio. */
export default function SeoContent() {
  const introParagraphs = homeSeo.paragraphs.slice(0, 5);
  const extendedParagraphs = homeSeo.paragraphs.slice(5);

  return (
    <section
      id="learn-more"
      className="relative py-24 overflow-hidden"
      aria-labelledby="seo-content-heading"
    >
      <div className="absolute inset-0 bg-accent wave-pattern" />
      <div className="absolute top-0 right-0 w-[32rem] h-[32rem] bg-primary/8 rounded-full blur-3xl -mr-64 -mt-64 pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-sakura/30 rounded-full blur-3xl -ml-40 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase mb-5">
            {homeSeo.badge}
          </span>
          <h2
            id="seo-content-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight"
          >
            {homeSeo.titleLine1}{" "}
            <span className="gradient-text">{homeSeo.titleHighlight}</span>
          </h2>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">{homeSeo.subtitle}</p>
          <div className="mt-8 flex justify-center gap-2" aria-hidden>
            <span className="w-12 h-1 bg-primary rounded-full" />
            <span className="w-3 h-1 bg-sakura rounded-full" />
            <span className="w-12 h-1 bg-primary/30 rounded-full" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {homeSeo.stats.map((stat) => (
            <div
              key={stat.label}
              className="relative bg-white border border-gray-100 p-5 sm:p-6 text-center shadow-sm hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-light scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <p className="text-3xl sm:text-4xl font-black gradient-text">{stat.value}</p>
              <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Intro + Programs */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10 mb-14">
          <div className="lg:col-span-3 relative bg-white border border-gray-100 shadow-sm">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-primary via-primary-light to-sakura" />
            <div className="p-6 sm:p-8 pl-7 sm:pl-9">
              <p className="text-xs font-black uppercase tracking-widest text-primary mb-5">
                About Achieve Japan
              </p>
              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                {introParagraphs.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="h-full flex flex-col bg-secondary border border-white/10 shadow-2xl overflow-hidden">
              <div className="relative px-6 py-7 bg-gradient-to-br from-primary via-primary-dark to-red-900">
                <div className="absolute inset-0 opacity-20 wave-pattern" />
                <p className="relative text-xs font-black uppercase tracking-widest text-white/80 mb-2">
                  {homeSeo.programsTitle}
                </p>
                <p className="relative text-white text-sm leading-relaxed">
                  {homeSeo.programsIntro}
                </p>
              </div>
              <ul className="flex-1 p-5 sm:p-6 space-y-4">
                {homeSeo.programs.map((item) => (
                  <li key={item.text.slice(0, 40)} className="flex items-start gap-3">
                    <span className="shrink-0 w-10 h-10 bg-white/10 border border-white/10 flex items-center justify-center text-lg">
                      {item.icon}
                    </span>
                    <span className="text-white/80 text-sm leading-relaxed pt-2">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Journey to Japan — visible steps + prose (matches HowTo schema) */}
        <div className="mb-14 bg-white border border-gray-100 shadow-sm p-6 sm:p-10">
          <p className="text-xs font-black uppercase tracking-widest text-primary mb-3">
            Your pathway
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
            {homeSeo.journeyTitle}
          </h3>
          <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-3xl">
            {homeSeo.journeyIntro}
          </p>

          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {homeSeo.journeySteps.map((step, index) => (
              <li
                key={step.title}
                className="border border-gray-100 p-5 bg-accent/50 hover:border-primary/20 hover:bg-white transition-colors duration-300"
              >
                <span className="inline-flex w-8 h-8 items-center justify-center bg-primary text-white text-xs font-black mb-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 text-gray-600 text-base leading-relaxed border-t border-gray-100 pt-8">
            {homeSeo.journeyParagraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>
        </div>

        {/* Highlight cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {homeSeo.highlightGroups.map((group) => (
            <div
              key={group.title}
              className="bg-white border border-gray-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-sakura-light flex items-center justify-center text-2xl mb-5">
                {group.icon}
              </div>
              <h3 className="text-lg font-extrabold text-gray-900 mb-4">{group.title}</h3>
              <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
                {group.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Extended prose — all remaining paragraphs for text ratio */}
        <div className="bg-white border border-gray-100 p-6 sm:p-8 shadow-sm mb-20">
          <p className="text-xs font-black uppercase tracking-widest text-primary mb-6">
            Complete guide for Bangladeshi candidates
          </p>
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 text-gray-600 text-base leading-relaxed">
            {extendedParagraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>
        </div>

        {/* FAQ — details keeps all answers in HTML */}
        <div className="relative overflow-hidden mb-14">
          <div className="absolute inset-0 bg-secondary" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-sakura/5" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative px-6 sm:px-10 py-14 sm:py-16">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white/90 text-sm font-bold tracking-widest uppercase mb-4 border border-white/10">
                FAQ
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {homeSeo.faqTitle}
              </h3>
              <p className="mt-3 text-white/60 max-w-xl mx-auto text-sm sm:text-base">
                Common questions about Japanese courses, SSW visas, and studying or working in Japan.
              </p>
            </div>

            <div className="space-y-3 max-w-4xl mx-auto">
              {homeSeo.faqs.map((item, index) => (
                <details
                  key={item.q}
                  className="group bg-white/5 border border-white/10 open:bg-white open:border-primary/40 open:shadow-lg open:shadow-primary/10 transition-all duration-300"
                  {...(index === 0 ? { open: true } : {})}
                >
                  <summary className="flex items-start gap-4 cursor-pointer list-none p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                    <span className="shrink-0 w-9 h-9 flex items-center justify-center text-sm font-black bg-white/10 text-white/70 group-open:bg-primary group-open:text-white transition-colors duration-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 pt-1 font-bold text-base sm:text-lg leading-snug text-white group-open:text-gray-900 transition-colors duration-300">
                      {item.q}
                    </span>
                    <ChevronIcon />
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pl-[4.25rem] sm:pl-[4.75rem]">
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Pathway links */}
        <nav
          className="flex flex-wrap justify-center gap-3"
          aria-label={homeSeo.navLabel}
        >
          {homeSeo.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-sm font-bold text-gray-800 shadow-sm hover:border-primary hover:text-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
            >
              {link.label}
              <svg
                className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
