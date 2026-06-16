"use client";

import React, { useState, useMemo } from "react";
import { Section, ChapterLabel, RevealOnScroll } from "@/components/Primitives";
import EventCard from "@/components/EventCard";
import { Sparkles, Megaphone, Calendar, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  category: "music" | "launch" | "poetry" | "comedy" | "art";
  image: string;
  status: "upcoming" | "past";
}

const EVENTS_DATA: EventItem[] = [
  {
    id: "1",
    title: "Friday Live Acoustic Sessions",
    description: "Wind down your week with candlelight, soft acoustics, and local songwriters playing intimate sets in our wooden loft. Free entry, reservation recommended.",
    date: "Every Friday Evening",
    time: "7:30 PM onwards",
    category: "music",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800",
    status: "upcoming",
  },
  {
    id: "2",
    title: "Poetry & Chai Slams",
    description: "An open mic stage for poetry, storytelling, and spoken word, accompanied by hot cups of masala chai. Come read your favorite verses or listen to locals.",
    date: "June 25, 2026",
    time: "6:00 PM – 8:30 PM",
    category: "poetry",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
    status: "upcoming",
  },
  {
    id: "3",
    title: "Book Launch: Rupa Bhullar",
    description: "Celebrate the launch of Chandigarh author Rupa Bhullar's newest novel. Includes an interactive Q&A session, readings by the author, and a book signing event.",
    date: "July 04, 2026",
    time: "5:00 PM – 7:00 PM",
    category: "launch",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800",
    status: "upcoming",
  },
  {
    id: "4",
    title: "Art Wall: Expressions of Sector 7",
    description: "We are converting our central brick wall into a display space for watercolor sketches of Chandigarh city by students from the Chandigarh College of Art.",
    date: "Permanent Display",
    time: "All Day",
    category: "art",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800",
    status: "upcoming",
  },
  {
    id: "5",
    title: "Stand-Up Comedy Showcase",
    description: "An evening of laughter featuring five of Chandigarh's finest stand-up comics testing their newest material. Cozy seating, hot drinks, and good giggles.",
    date: "May 29, 2026",
    time: "8:00 PM – 10:00 PM",
    category: "comedy",
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eed262?auto=format&fit=crop&q=80&w=800",
    status: "past",
  },
  {
    id: "6",
    title: "Creative Writing Workshop",
    description: "A three-hour intensive workshop guided by visiting writers, focusing on world-building, narrative voice, and building a writing routine.",
    date: "May 15, 2026",
    time: "2:00 PM – 5:00 PM",
    category: "launch",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
    status: "past",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Events" },
  { id: "music", label: "Acoustic Nights" },
  { id: "launch", label: "Book Launches" },
  { id: "poetry", label: "Poetry & Open Mic" },
  { id: "comedy", label: "Comedy Nights" },
  { id: "art", label: "Art Displays" },
];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "upcoming" | "past">("all");

  const filteredEvents = useMemo(() => {
    return EVENTS_DATA.filter((evt) => {
      // Category filter
      if (selectedCategory !== "all" && evt.category !== selectedCategory) {
        return false;
      }
      // Status filter
      if (statusFilter !== "all" && evt.status !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, statusFilter]);

  return (
    <div className="pt-24 min-h-screen bg-paper">
      {/* 1. HEADER */}
      <header className="py-12 px-6 text-center max-w-3xl mx-auto border-b border-shadow-soft">
        <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-3 block">
          Chapter III — Gatherings
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso leading-none">
          Events & Gatherings
        </h1>
        <p className="text-muted text-sm md:text-base mt-4 leading-relaxed max-w-xl mx-auto">
          We believe the best chapters of life are co-authored. Join us for acoustic music, poetry workshops, comedy, and book signings.
        </p>
      </header>

      {/* 2. FILTERS */}
      <div className="sticky top-[72px] md:top-[88px] z-30 bg-paper/95 backdrop-blur-md border-b border-shadow-soft py-4 px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Categories */}
          <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 w-full sm:w-auto snap-inline" aria-label="Event category filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider whitespace-nowrap border transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-amber snap-item ${
                  selectedCategory === cat.id
                    ? "bg-espresso text-cream border-espresso"
                    : "bg-cream text-espresso border-shadow-soft hover:border-amber"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </nav>

          {/* Status filter Toggle */}
          <div className="flex items-center border border-shadow-soft rounded-lg bg-cream overflow-hidden shrink-0">
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider focus:outline-none ${
                statusFilter === "all" ? "bg-espresso text-cream" : "text-espresso hover:bg-shadow-soft"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter("upcoming")}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider focus:outline-none ${
                statusFilter === "upcoming" ? "bg-espresso text-cream" : "text-espresso hover:bg-shadow-soft"
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setStatusFilter("past")}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider focus:outline-none ${
                statusFilter === "past" ? "bg-espresso text-cream" : "text-espresso hover:bg-shadow-soft"
              }`}
            >
              Past
            </button>
          </div>
        </div>
      </div>

      {/* 3. EVENT CARDS LIST */}
      <Section className="py-12">
        <div className="max-w-6xl mx-auto">
          {filteredEvents.length > 0 ? (
            <div className="flex flex-col gap-8">
              {filteredEvents.map((evt, index) => (
                <RevealOnScroll key={evt.id} delay={index * 0.08}>
                  <EventCard {...evt} />
                </RevealOnScroll>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 max-w-md mx-auto">
              <Calendar className="w-12 h-12 text-amber mx-auto mb-4" />
              <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
                Silence in the Library
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                There are no scheduled events matching the active filter criteria. Check back soon for new schedules.
              </p>
            </div>
          )}
        </div>
      </Section>

      {/* 4. HOST YOUR EVENT / DISPLAY ART CTA */}
      <section className="bg-espresso text-cream py-20 px-6 text-center border-t border-coffee relative overflow-hidden">
        {/* Subtle graphics details */}
        <div className="absolute inset-0 bg-gradient-to-r from-espresso to-coffee opacity-30 pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
          <Megaphone className="w-12 h-12 text-amber mb-6 animate-pulse" />
          <ChapterLabel chapter="Notice" title="Free Community Space" dark />
          
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6 text-cream leading-tight">
            Host Your Event or Display Your Art. <br />
            Always Free.
          </h2>
          
          <p className="text-cream/80 text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto">
            We are committed to nurturing Chandigarh's local talent. If you are an author planning a reading, a songwriter seeking a listening room, or an artist looking for a wall to display your work, our doors are open. We charge zero booking fees for community arts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link
              href="/contact"
              className="bg-amber text-espresso hover:bg-caramel font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-lg shadow-md transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href="https://wa.me/919876919276?text=Hi!%20I'm%20an%20artist/author%20and%2520I'd%20like%20to%20host%20an%20event%20at%20The%20Hedgehog%20Caf%C3%A9."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cream/20 bg-cream/5 text-cream hover:bg-cream hover:text-espresso font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-lg transition-all"
            >
              WhatsApp Proposals
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
