import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Section, ChapterLabel, RevealOnScroll } from "@/components/Primitives";
import { Clock, Calendar, ArrowRight, BookMarked } from "lucide-react";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  chapter: string;
}

const POSTS: BlogPost[] = [
  {
    slug: "books-to-read-with-cappuccino-tart",
    title: "Five Books to Read with a Cappuccino Tart",
    excerpt: "Matching the rich, espresso notes of our signature dessert with the right literary tone. From the slow, surreal pacing of Haruki Murakami to the magical realism of Gabriel García Márquez.",
    date: "June 15, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    chapter: "Chapter I — Gastronomic Parallels",
  },
  {
    slug: "how-we-sourced-three-thousand-books",
    title: "How We Sourced 3,000 Books: A Chandigarh Odyssey",
    excerpt: "Behind the scenes of building Sector 7-C's first book café library. Sifting through local antique book markets in Sector 15, receiving community donations, and cataloging a living collection.",
    date: "May 20, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800",
    chapter: "Chapter II — Library Archives",
  },
  {
    slug: "the-art-of-the-culinary-pun",
    title: "The Art of the Pun: Translating Fiction to Plates",
    excerpt: "Why is a panini named 'Gone Grill'? How do we turn classic titles like 'Moby Dick' or 'Peter Pan' into skewers and buttermilk pancakes? A look into the culinary adaptation of literature.",
    date: "April 12, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
    chapter: "Chapter III — Barista Marginalia",
  },
];

export default function BlogPage() {
  return (
    <div className="pt-24 min-h-screen bg-paper text-espresso">
      {/* Page Header */}
      <header className="py-12 px-6 text-center max-w-3xl mx-auto border-b border-shadow-soft">
        <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-3 block">
          Chapter V — Marginalia
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso leading-none">
          Bookish Thoughts
        </h1>
        <p className="text-muted text-sm md:text-base mt-4 leading-relaxed max-w-xl mx-auto">
          Short essays on coffee philosophy, book lists, and the culture of a third workspace. Written by our baristas and local readers.
        </p>
      </header>

      {/* Blog Cards Grid */}
      <Section className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {POSTS.map((post, index) => (
            <RevealOnScroll key={post.slug} delay={index * 0.1} className="flex flex-col h-full">
              <article className="group bg-cream border border-shadow-soft rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-500 flex flex-col h-full">
                
                {/* Cover Image */}
                <div className="relative h-56 w-full overflow-hidden bg-espresso/5">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-103 transition-transform duration-700 ease-cinematic"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                  <span className="absolute top-4 left-4 z-10 bg-espresso/80 text-cream text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded">
                    {post.chapter}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    {/* Date / Read Time */}
                    <div className="flex items-center gap-4 text-xs text-muted mb-3 font-sans">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h2 className="font-serif text-lg md:text-xl font-bold leading-snug mb-3 text-espresso group-hover:text-amber transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted text-xs leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Read More Link */}
                  <div className="border-t border-shadow-soft pt-4 mt-auto">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-amber group-hover:text-espresso transition-colors duration-300">
                      Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>

              </article>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Literary Signoff band */}
      <section className="bg-cream border-t border-b border-shadow-soft py-16 text-center px-6">
        <div className="max-w-xl mx-auto flex flex-col items-center">
          <BookMarked className="w-8 h-8 text-amber mb-4" />
          <h3 className="font-serif text-xl font-bold text-espresso mb-2">Want to write for the Marginalia?</h3>
          <p className="text-muted text-xs leading-relaxed mb-6">
            We are always looking for guest posts, poetry reviews, or local photo journals. Drop us a note at the café or contact us.
          </p>
          <Link href="/contact" className="text-espresso hover:text-amber font-semibold text-xs tracking-widest uppercase inline-flex items-center gap-1">
            Contact the Editor <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
