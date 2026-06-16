"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, Instagram, Facebook, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-espresso text-cream border-t border-coffee py-16 md:py-24 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 relative z-10">
        
        {/* About Column */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-serif text-2xl font-bold tracking-wide text-cream">
              The Hedgehog
            </span>
          </Link>
          <p className="text-cream/70 text-sm leading-relaxed max-w-sm">
            Chandigarh's first book café. A cozy library, co-working space, and culinary kitchen woven into one beautiful secret. Established 2017.
          </p>
          <div className="flex items-center gap-4 text-amber">
            <a
              href="https://www.instagram.com/thehedgehogcafe"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className="hover:text-caramel transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.facebook.com/thehedgehogcafe"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Facebook"
              className="hover:text-caramel transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Chapters / Quick Links */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-lg text-amber font-semibold tracking-wider">
            Index
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-cream/70">
            <li>
              <Link href="/menu" className="hover:text-amber transition-colors">
                Chapter I: The Menu
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber transition-colors">
                Chapter II: Our Story
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-amber transition-colors">
                Chapter III: Events & Art
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-amber transition-colors">
                Chapter IV: The Gallery
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-amber transition-colors">
                Chapter V: Bookish Thoughts
              </Link>
            </li>
            <li>
              <Link href="/reservations" className="hover:text-amber transition-colors font-semibold text-amber">
                Book a Table
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Hours */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-lg text-amber font-semibold tracking-wider">
            Hours & Coffee
          </h3>
          <div className="flex flex-col gap-4 text-sm text-cream/70">
            <div>
              <p className="font-semibold text-cream">Daily, 9:30 AM – 11:30 PM</p>
              <p className="text-xs text-cream/50 mt-1">Serving all-day breakfast & coffee</p>
            </div>
            <div className="flex items-start gap-3 mt-2">
              <MapPin className="w-5 h-5 text-amber shrink-0 mt-0.5" />
              <span>SCF-12, Inner Market, Sector 7-C, Chandigarh, 160019</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-amber shrink-0" />
              <span>0172 473 0478 · +91 98769 19276</span>
            </div>
          </div>
        </div>

        {/* Newsletter / Join the Club */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-lg text-amber font-semibold tracking-wider">
            Literary Club
          </h3>
          <p className="text-cream/70 text-sm leading-relaxed">
            Subscribe for notifications about upcoming Friday acoustic nights, poetry slams, and book launches.
          </p>
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-coffee text-cream placeholder-cream/40 border border-cream/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-2 p-2 text-cream/70 hover:text-amber transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="bg-coffee/40 border border-amber/20 text-cream/90 rounded-lg px-4 py-3 text-sm">
              Welcome to the chapter! Check your inbox soon.
            </div>
          )}
        </div>
      </div>

      {/* Footer Bottom copyright & quote */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 md:mt-24 pt-8 border-t border-coffee flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/40 text-center md:text-left">
        <div>
          <p>© {new Date().getFullYear()} The Hedgehog Café. All rights reserved.</p>
          <p className="mt-1 text-cream/30">Sector 7-C, Chandigarh's First Book Café.</p>
        </div>
        <div className="font-serif italic text-cream/60">
          "May your coffee be strong and your chapters be long."
        </div>
      </div>
    </footer>
  );
}
