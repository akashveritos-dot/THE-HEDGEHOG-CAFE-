"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, ArrowUpRight } from "lucide-react";

interface EventProps {
  title: string;
  description: string;
  date: string;
  time: string;
  category: "music" | "launch" | "poetry" | "comedy" | "art";
  image: string;
  status: "upcoming" | "past";
}

export default function EventCard({
  title,
  description,
  date,
  time,
  category,
  image,
  status,
}: EventProps) {
  const categoryLabels = {
    music: "Live Music",
    launch: "Book Launch",
    poetry: "Poetry & Chai",
    comedy: "Comedy Night",
    art: "Art Display",
  };

  const categoryColors = {
    music: "bg-amber/15 text-amber",
    launch: "bg-espresso/10 text-espresso",
    poetry: "bg-amber-100 text-amber-800",
    comedy: "bg-rose-100 text-rose-800",
    art: "bg-emerald-100 text-emerald-800",
  };

  return (
    <article className="group bg-cream border border-shadow-soft rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 flex flex-col md:flex-row h-full">
      {/* Image container */}
      <div className="relative w-full md:w-48 lg:w-56 h-48 md:h-auto overflow-hidden bg-espresso/5 shrink-0">
        <Image
          src={image}
          alt={`Event cover for ${title}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-cinematic"
          sizes="(max-width: 768px) 100vw, 300px"
        />
        {/* Status chip */}
        <span
          className={`absolute top-4 left-4 z-10 text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded ${
            status === "upcoming" ? "bg-amber text-espresso" : "bg-espresso/70 text-cream"
          }`}
        >
          {status}
        </span>
      </div>

      {/* Details Container */}
      <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
        <div>
          {/* Category Chip & Date */}
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span
              className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md ${categoryColors[category]}`}
            >
              {categoryLabels[category]}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Calendar className="w-3.5 h-3.5" />
              <span>{date}</span>
            </div>
          </div>

          <h3 className="font-serif text-xl font-bold leading-tight mb-2 text-espresso group-hover:text-amber transition-colors duration-300">
            {title}
          </h3>
          <p className="text-muted text-sm leading-relaxed mb-6">
            {description}
          </p>
        </div>

        {/* Card Footer Info & Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-shadow-soft pt-4 mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-muted font-mono">
            <MapPin className="w-3.5 h-3.5 text-amber" />
            <span>Sector 7-C · {time}</span>
          </div>

          {status === "upcoming" ? (
            <Link
              href="/reservations"
              className="inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-amber hover:text-espresso transition-colors group-hover:translate-x-1 duration-300"
            >
              Reserve Table <ArrowUpRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="text-xs font-semibold tracking-widest uppercase text-muted italic">
              Completed
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
