import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { GALLERY, getGalleryItem } from "@/lib/gallery";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GALLERY.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getGalleryItem(slug);
  if (!item) return { title: "Gallery | Achieve Japan" };
  return {
    title: `${item.title} | Gallery | Achieve Japan`,
    description: item.description,
    openGraph: { images: [{ url: item.image }] },
  };
}

export default async function GalleryDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getGalleryItem(slug);
  if (!item) notFound();

  const others = GALLERY.filter((g) => g.slug !== item.slug).slice(0, 3);

  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#E60023] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to Gallery
        </Link>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-8 relative aspect-[4/3] overflow-hidden bg-gray-100">
              <Image
                src={item.image}
                alt={item.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-[#E60023] text-xs font-bold tracking-[0.25em] uppercase mb-4">
                {item.date}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-5">
                {item.title}
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed">{item.description}</p>

              <div className="mt-10 pt-8 border-t border-gray-100">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#E60023] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#B8001C] transition-colors"
                >
                  All Photos
                </Link>
              </div>
            </div>
          </div>

          {others.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">More from Gallery</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {others.map((g) => (
                  <Link key={g.slug} href={`/gallery/${g.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 mb-3">
                      <Image
                        src={g.image}
                        alt={g.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="font-bold text-gray-900 group-hover:text-[#E60023] transition-colors">
                      {g.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
