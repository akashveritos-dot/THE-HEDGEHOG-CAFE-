"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Section, ChapterLabel, RevealOnScroll } from "@/components/Primitives";
import Lightbox from "@/components/Lightbox";
import { Maximize2, Camera } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  aspect: "aspect-square" | "aspect-video" | "aspect-[3/4]" | "aspect-[4/5]";
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800",
    alt: "Warm wooden bookshelves and gold hanging lights inside the café loft",
    caption: "The Sanctuary Loft",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    alt: "Freshly brewed pour-over coffee sitting next to an open notebook",
    caption: "Artisanal Pour-Over Coffee",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800",
    alt: "A golden stack of Peter Pan pancakes drizzled with maple syrup",
    caption: "Peter Pan-cakes Breakfast",
    aspect: "aspect-video",
  },
  {
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800",
    alt: "A massive floor-to-ceiling bookshelf filled with older novels",
    caption: "The 3,000-Book Wall",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800",
    alt: "A pressed Gone Grill pesto panini served on parchment paper",
    caption: "The Gone Grill Panini",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800",
    alt: "Local Chandigarh singer playing an acoustic guitar by candlelight",
    caption: "Friday Acoustic Sessions",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
    alt: "Our signature Café Mocha dusted with cocoa powder in a dark ceramic cup",
    caption: "Café Mocha Art",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800",
    alt: "Freshly baked cinnamon hedgehog cookies sitting in a small wire basket",
    caption: "Cinnamon Hedgehog Cookies",
    aspect: "aspect-video",
  },
  {
    src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
    alt: "A writer holding a pen over a notebook next to a steaming hot chocolate",
    caption: "A Cozy Writing Desk",
    aspect: "aspect-[3/4]",
  },
];

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="pt-24 min-h-screen bg-paper">
      {/* Editorial Header */}
      <header className="py-12 px-6 text-center max-w-3xl mx-auto border-b border-shadow-soft">
        <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-3 block">
          Chapter IV — Illustrations
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso leading-none">
          Visual Annotations
        </h1>
        <p className="text-muted text-sm md:text-base mt-4 leading-relaxed max-w-xl mx-auto">
          A glance inside our cozy bookstore, artisanal plates, and acoustic evenings. Tap any photo to read its caption.
        </p>
      </header>

      {/* Masonry Columns Gallery */}
      <Section className="py-16">
        <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, index) => (
            <RevealOnScroll
              key={index}
              delay={(index % 3) * 0.05}
              className="break-inside-avoid relative group rounded-xl overflow-hidden shadow-xs border border-shadow-soft bg-cream cursor-zoom-in"
            >
              <div
                className={`relative w-full ${img.aspect}`}
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-all duration-700 ease-cinematic"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Hover overlay detail */}
                <div className="absolute inset-0 bg-espresso/50 opacity-0 group-hover:opacity-100 transition-opacity duration-355 flex flex-col justify-end p-6 z-10">
                  <div className="flex items-center justify-between text-cream">
                    <div>
                      <span className="text-[10px] text-amber font-mono uppercase tracking-widest block mb-1">
                        Plate {index + 1}
                      </span>
                      <h3 className="font-serif text-lg font-bold leading-tight">
                        {img.caption}
                      </h3>
                    </div>
                    <Maximize2 className="w-5 h-5 text-cream/70 group-hover:text-amber transition-colors shrink-0" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Lightbox component */}
      <Lightbox
        images={GALLERY_IMAGES}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
