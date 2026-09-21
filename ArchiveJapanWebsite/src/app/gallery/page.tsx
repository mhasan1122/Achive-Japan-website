import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { GALLERY } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery | Achieve Japan",
  description:
    "Photos from Achieve Japan events, orientations, student celebrations, and partner visits at our training institute.",
};

export default function GalleryPage() {
  return (
    <main className="flex-1 min-h-screen bg-white">
      <Navbar />

      <section className="relative pt-36 pb-16 bg-[#1a1a2e] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#1a1a2e] to-[#2a1520]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#E60023] text-xs font-bold tracking-[0.25em] uppercase mb-4">Gallery</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Moments at Achieve Japan
          </h1>
          <p className="text-white/65 text-lg max-w-2xl">
            Events, orientations, and life at our Japanese language &amp; career training institute.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY.map((item) => (
              <Link
                key={item.slug}
                href={`/gallery/${item.slug}`}
                className="group block bg-white overflow-hidden border border-gray-100 hover:border-gray-200 transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[#E60023] text-xs font-bold tracking-widest uppercase mb-2">
                    {item.date}
                  </p>
                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#E60023] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-gray-600 text-sm line-clamp-2">{item.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E60023]">
                    View photo
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
