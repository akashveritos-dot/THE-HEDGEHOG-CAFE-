"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "./Primitives";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Our Story", href: "/about" },
    { name: "Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const isHomePage = pathname === "/";
  const isHeaderDark = isHomePage && !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isHeaderDark
          ? "bg-transparent py-5"
          : "bg-cream/90 backdrop-blur-md py-3 shadow-sm border-b border-shadow-soft"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo matching the real brand logo styling in the image */}
        <Link
          href="/"
          className="flex flex-col items-center justify-center text-center group focus-visible:outline-none"
          aria-label="The Hedgehog Café - Go to Home"
        >
          <span
            className={`text-[9px] tracking-[0.25em] font-sans font-bold leading-none transition-colors duration-300 ${
              isHeaderDark ? "text-cream" : "text-espresso"
            }`}
          >
            THE
          </span>
          <span className="font-sans text-xl md:text-2xl font-black tracking-wide leading-none my-1 text-[#E2583E] group-hover:scale-102 transition-transform duration-300">
            HEDGEHOG
          </span>
          <span
            className={`text-[9px] md:text-[10px] tracking-[0.2em] font-sans font-bold leading-none transition-colors duration-300 ${
              isHeaderDark ? "text-cream" : "text-espresso"
            }`}
          >
            — CAFE —
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`relative text-xs tracking-widest uppercase font-semibold transition-colors duration-300 py-2 focus-visible:outline-none ${
                      isActive
                        ? "text-amber"
                        : isHeaderDark
                        ? "text-cream/90 hover:text-amber"
                        : "text-espresso/80 hover:text-amber"
                    }`}
                  >
                    {link.name}
                    {/* Underline on Hover / Active */}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-amber" />
                    )}
                    {!isActive && (
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-amber transition-all duration-300 hover:w-full group-hover:w-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Reserved CTA with proper background contrast depending on state */}
          <Link href="/reservations" passHref>
            <MagneticButton
              className={`font-bold text-xs tracking-widest uppercase px-6 py-3 rounded-lg shadow-sm transition-all duration-300 ${
                isHeaderDark
                  ? "bg-cream text-espresso hover:bg-amber hover:text-espresso"
                  : "bg-espresso text-cream hover:bg-amber hover:text-espresso"
              }`}
            >
              Reserve Table
            </MagneticButton>
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className={`lg:hidden hover:text-amber transition-colors focus:outline-none ${
            isHeaderDark ? "text-cream" : "text-espresso"
          }`}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[60px] bg-cream border-b border-shadow-soft shadow-lg py-8 px-6 lg:hidden flex flex-col gap-6 z-40 transition-all duration-300 ease-cinematic">
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`block text-sm tracking-widest uppercase font-medium py-2 ${
                        isActive ? "text-amber border-l-2 border-amber pl-3" : "text-espresso/80 pl-3"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link href="/reservations" className="w-full mt-2" onClick={() => setMobileMenuOpen(false)}>
            <button className="w-full bg-espresso text-cream hover:bg-amber hover:text-espresso font-semibold text-xs tracking-widest uppercase py-4 rounded-lg shadow-sm transition-colors duration-300">
              Reserve a Table
            </button>
          </Link>
        </div>
      )}
    </header>
  );
}
