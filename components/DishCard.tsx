"use client";

import React from "react";
import Image from "next/image";
import { Leaf } from "lucide-react";

interface DishProps {
  name: string;
  bookInspiration: string;
  description: string;
  price: number;
  isVeg: boolean;
  image: string;
  isSignature?: boolean;
}

export default function DishCard({
  name,
  bookInspiration,
  description,
  price,
  isVeg,
  image,
  isSignature = false,
}: DishProps) {
  return (
    <article className="group relative bg-cream border border-shadow-soft rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 flex flex-col h-full">
      {/* Signature tag */}
      {isSignature && (
        <span className="absolute top-4 left-4 z-20 bg-amber text-espresso text-[10px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-md shadow-sm">
          Signature
        </span>
      )}

      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-espresso/5">
        <Image
          src={image}
          alt={`Photo of ${name}, a delicious culinary dish`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-cinematic filter brightness-95 group-hover:brightness-90"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Book Inspiration Overlay */}
        <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center z-10 backdrop-blur-xs">
          <p className="text-xs text-amber font-mono uppercase tracking-widest mb-2">
            Literary Inspiration
          </p>
          <h4 className="font-serif text-cream text-lg md:text-xl font-bold italic leading-tight">
            "{bookInspiration}"
          </h4>
          <span className="h-[1px] w-8 bg-amber/50 my-3"></span>
          <p className="text-cream/80 text-xs font-sans tracking-wide">
            A culinary translation of a classic.
          </p>
        </div>
      </div>

      {/* Content Details */}
      <div className="p-6 flex flex-col justify-between flex-grow bg-cream">
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className="font-serif text-lg md:text-xl font-bold leading-snug text-espresso group-hover:text-amber transition-colors duration-300">
              {name}
            </h3>
            <span className="font-serif font-semibold text-espresso shrink-0 text-base md:text-lg">
              ₹{price}
            </span>
          </div>

          <p className="text-muted text-sm leading-relaxed mb-6 font-sans">
            {description}
          </p>
        </div>

        {/* Card Footer tags */}
        <div className="flex items-center justify-between border-t border-shadow-soft pt-4 mt-auto">
          <div className="flex items-center gap-2">
            {isVeg ? (
              <span className="flex items-center gap-1.5 text-emerald-800 text-xs font-medium bg-emerald-50 border border-emerald-200/50 px-2 py-1 rounded-md">
                <Leaf className="w-3.5 h-3.5" />
                Veg
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-amber-900 text-xs font-medium bg-amber-50 border border-amber-200/50 px-2 py-1 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-800" />
                Non-Veg
              </span>
            )}
          </div>
          <span className="text-[10px] text-muted tracking-wider uppercase font-mono">
            Chapter: Culinary Puns
          </span>
        </div>
      </div>
    </article>
  );
}
