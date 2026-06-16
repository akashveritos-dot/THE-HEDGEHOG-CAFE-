"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  images: { src: string; alt: string; caption?: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Lock scrolling on root body
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Image Lightbox"
        className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-espresso/95 backdrop-blur-md px-4"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-6 right-6 text-cream/70 hover:text-amber transition-colors p-2 z-[10002] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Content Box */}
        <div className="relative w-full max-w-5xl h-[70vh] flex items-center justify-center select-none">
          {/* Prev button */}
          <button
            onClick={onPrev}
            aria-label="Previous image"
            className="absolute left-0 md:left-4 z-[10001] bg-paper/10 hover:bg-paper/20 text-cream p-3 rounded-full backdrop-blur-sm transition-all hover:text-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image container */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full flex items-center justify-center"
            onClick={(e) => {
              // Close if clicking outside the image boundaries
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              className="object-contain"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </motion.div>

          {/* Next button */}
          <button
            onClick={onNext}
            aria-label="Next image"
            className="absolute right-0 md:right-4 z-[10001] bg-paper/10 hover:bg-paper/20 text-cream p-3 rounded-full backdrop-blur-sm transition-all hover:text-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Info panel */}
        <div className="mt-6 text-center max-w-xl">
          <p className="text-xs text-amber uppercase tracking-wider mb-2 font-mono">
            {currentIndex + 1} / {images.length}
          </p>
          {currentImage.caption && (
            <h3 className="text-xl font-serif text-cream leading-snug">
              {currentImage.caption}
            </h3>
          )}
          <p className="text-sm text-cream/60 mt-1 italic">
            {currentImage.alt}
          </p>
        </div>
      </div>
    </AnimatePresence>
  );
}
