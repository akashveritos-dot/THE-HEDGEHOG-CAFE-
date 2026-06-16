import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Section, ChapterLabel, RevealOnScroll } from "@/components/Primitives";
import { Heart, Compass, BookOpen, Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen bg-paper text-espresso">
      {/* 1. EDITORIAL HEADER */}
      <header className="py-16 px-6 text-center max-w-3xl mx-auto border-b border-shadow-soft">
        <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-3 block">
          The Prologue
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso leading-none">
          Our Story
        </h1>
        <p className="text-muted text-sm md:text-base mt-4 leading-relaxed max-w-xl mx-auto italic font-serif">
          "A wood-panelled room, three thousand characters, and the smell of fresh espresso."
        </p>
      </header>

      {/* 2. THE ORIGIN STORY */}
      <Section className="border-b border-shadow-soft">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <ChapterLabel chapter="Chapter I" title="A Kept Secret (Est. 2017)" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso leading-tight">
              It Began with a Simple Draft.
            </h2>
            <div className="text-muted text-sm md:text-base leading-relaxed flex flex-col gap-4">
              <p>
                In 2017, we opened the doors to The Hedgehog Café in Sector 7-C, Chandigarh. The dream was simple: build a sanctuary. We wanted a third-space that escaped the sterile aesthetic of modern office spaces and the loud, transient rush of typical high-street coffee houses.
              </p>
              <p>
                We started with a wooden loft, gold lights, and a few hundred books from our personal collection. We believed that if we built a cozy, warm space lined with books, people would come for the food but stay for the peace.
              </p>
              <p>
                Over the years, the café has grown into a community staple. It has become a home for Chandigarh’s writers, artists, students, and caffeine enthusiasts.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-96 lg:h-[480px] w-full rounded-xl overflow-hidden shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=1000"
              alt="Golden lighting and wooden shelves inside The Hedgehog Café"
              fill
              className="object-cover filter brightness-95"
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>
        </div>
      </Section>

      {/* 3. PULL QUOTE SECTION */}
      <section className="bg-espresso text-cream py-20 px-6 text-center relative overflow-hidden border-b border-coffee">
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 to-coffee/40 pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <Quote className="w-12 h-12 text-amber/30 mb-6" />
          <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl font-bold italic leading-relaxed max-w-3xl mb-8">
            "We didn't want to build just another restaurant. We wanted to design a cozy living room for Chandigarh, where you can lose track of time, annotate a book, and find a companion in a stranger's review."
          </blockquote>
          <cite className="font-mono text-xs uppercase tracking-widest text-amber not-italic">
            — The Founder's Notes
          </cite>
        </div>
      </section>

      {/* 4. THE 3,000-BOOK COLLECTION */}
      <Section className="border-b border-shadow-soft bg-cream">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          <div className="lg:col-span-6 order-last lg:order-first relative h-96 lg:h-[480px] w-full rounded-xl overflow-hidden shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=1000"
              alt="Enormous bookshelf filled with novels and anthologies"
              fill
              className="object-cover filter brightness-90"
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <ChapterLabel chapter="Chapter II" title="The 3,000 Book Collection" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso leading-tight">
              A Living Library.
            </h2>
            <div className="text-muted text-sm md:text-base leading-relaxed flex flex-col gap-4">
              <p>
                The spine of our café is the library wall, holding over 3,000 curated books. Here, you will find everything from classic continental literature and poetry books to modern design anthologies, plays, and reference guides.
              </p>
              <p>
                Our books carry the history of our visitors. Open any cover, and you might find pencil annotations in the margins, forgotten bus tickets used as bookmarks, or small notes left behind by readers. 
              </p>
              <p>
                We believe that books are meant to be shared, discussed, and filled with memories. You are always welcome to pick any book, grab a corner desk, and read for hours.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 5. PHILOSOPHY / THE THREE PILLARS */}
      <Section className="bg-paper">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <ChapterLabel chapter="Chapter III" title="Our Philosophy" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso">
              The Three Pillars of The Hedgehog
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-cream/50 border border-shadow-soft">
              <BookOpen className="w-10 h-10 text-amber mb-4" />
              <h3 className="font-serif text-lg font-bold text-espresso mb-2">Curated Reading</h3>
              <p className="text-muted text-xs leading-relaxed">
                A library that spans disciplines, designed to invite curiosity, slow hours, and thoughtful deep-dives.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-cream/50 border border-shadow-soft">
              <Compass className="w-10 h-10 text-amber mb-4" />
              <h3 className="font-serif text-lg font-bold text-espresso mb-2">Artisanal Hospitality</h3>
              <p className="text-muted text-xs leading-relaxed">
                Continental culinary recipes and specialty coffee brews named with literary wordplay, made with heart.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-cream/50 border border-shadow-soft">
              <Heart className="w-10 h-10 text-amber mb-4" />
              <h3 className="font-serif text-lg font-bold text-espresso mb-2">Inclusive Workspace</h3>
              <p className="text-muted text-xs leading-relaxed">
                A pet-friendly, quiet third-space equipped with fast Wi-Fi and power outlets to empower local creators.
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <RevealOnScroll>
              <h3 className="font-serif text-2xl font-semibold mb-4 text-espresso">
                Want to read with a Cappuccino Tart?
              </h3>
              <Link href="/reservations" className="inline-block">
                <button className="bg-espresso text-cream hover:bg-amber hover:text-espresso font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-lg shadow-sm transition-colors duration-300">
                  Book a Reading Desk
                </button>
              </Link>
            </RevealOnScroll>
          </div>
        </div>
      </Section>
    </div>
  );
}
