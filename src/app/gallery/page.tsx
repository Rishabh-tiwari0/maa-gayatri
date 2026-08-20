"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "@/data/gallery";

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  function close() {
    setActiveIndex(null);
  }
  function prev() {
    setActiveIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length));
  }
  function next() {
    setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));
  }

  return (
    <>
      <section className="bg-brand-deep text-white">
        <div className="container-page py-16 sm:py-20">
          <span className="eyebrow text-care-teal">Gallery</span>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            A look inside the hospital
          </h1>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {galleryImages.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActiveIndex(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-slate-100"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={500}
                height={i % 3 === 0 ? 650 : 400}
                className="w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-left text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
                {img.alt}
              </span>
            </button>
          ))}
        </div>
      </section>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
        >
          <button onClick={close} className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close">
            <X className="h-6 w-6" />
          </button>
          <button onClick={prev} className="absolute left-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6" aria-label="Previous image">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button onClick={next} className="absolute right-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6" aria-label="Next image">
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="relative h-[70vh] w-full max-w-3xl">
            <Image
              src={galleryImages[activeIndex].src}
              alt={galleryImages[activeIndex].alt}
              fill
              className="object-contain"
            />
          </div>
          <p className="absolute bottom-6 text-sm text-white/80">{galleryImages[activeIndex].alt}</p>
        </div>
      )}
    </>
  );
}
