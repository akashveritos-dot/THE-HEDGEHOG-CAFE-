"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Home, ChevronRight } from "lucide-react";
import { Section, MagneticButton } from "@/components/Primitives";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper text-espresso p-6 font-sans">
      <Section className="max-w-2xl mx-auto border border-shadow-soft rounded-2xl bg-cream p-8 md:p-12 shadow-sm text-center flex flex-col items-center">
        
        {/* Witty icon */}
        <div className="w-16 h-16 bg-amber/10 text-amber rounded-full flex items-center justify-center mb-6">
          <BookOpen className="w-8 h-8 stroke-[1.5]" />
        </div>

        {/* Witty Headline */}
        <span className="text-xs font-mono text-amber uppercase tracking-[0.25em] mb-3 block">
          Error 404 // Lost Chapter
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-espresso leading-tight">
          This Chapter Seems to be Missing.
        </h1>

        {/* Marginalia copy */}
        <p className="text-muted text-sm md:text-base leading-relaxed mb-8 max-w-md">
          We searched the bookshelves and checked under the reading desks, but the page you are looking for has been torn out, miscataloged, or was never written in the first place. 
        </p>

        {/* Recommended Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-sm mb-8">
          <Link href="/" passHref className="w-full sm:w-auto">
            <MagneticButton className="bg-espresso text-cream hover:bg-amber hover:text-espresso w-full px-6 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors">
              <Home className="w-4 h-4" /> Go to Prologue
            </MagneticButton>
          </Link>
          <Link href="/menu" className="w-full sm:w-auto">
            <button className="border border-espresso text-espresso hover:bg-espresso hover:text-cream w-full px-6 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-widest transition-colors focus:outline-none">
              Browse Menu
            </button>
          </Link>
        </div>

        {/* Quick Directory links */}
        <div className="border-t border-shadow-soft pt-6 w-full text-xs text-muted">
          <p className="mb-3 font-semibold uppercase text-[10px] tracking-widest text-espresso">Quick Directory</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/about" className="hover:text-amber flex items-center gap-0.5">
              Our Story <ChevronRight className="w-3 h-3" />
            </Link>
            <Link href="/events" className="hover:text-amber flex items-center gap-0.5">
              Events <ChevronRight className="w-3 h-3" />
            </Link>
            <Link href="/contact" className="hover:text-amber flex items-center gap-0.5">
              Contact Desk <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

      </Section>
    </div>
  );
}
