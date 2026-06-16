"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useMotionValue, useSpring } from "framer-motion";

// Section wrapper for consistent layout padding
export function Section({
  children,
  className = "",
  id,
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}) {
  return (
    <section
      id={id}
      className={`py-20 md:py-32 px-6 md:px-12 lg:px-24 w-full relative ${
        dark ? "bg-espresso text-cream" : "bg-paper text-espresso"
      } ${className}`}
    >
      {children}
    </section>
  );
}

// ChapterLabel mimicking book chapters style
export function ChapterLabel({
  chapter,
  title,
  dark = false,
}: {
  chapter: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 text-xs tracking-[0.2em] uppercase mb-8 font-sans ${
        dark ? "text-amber" : "text-amber"
      }`}
    >
      <span className="font-semibold">{chapter}</span>
      <span className={`h-[1px] w-12 ${dark ? "bg-amber/30" : "bg-amber/30"}`}></span>
      <span className={dark ? "text-cream/60" : "text-muted"}>{title}</span>
    </div>
  );
}

// Scroll animation container respecting accessibility requirements
export function RevealOnScroll({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: shouldReduceMotion ? 0.3 : 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Staggered children wrapper
export function StaggerContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

// Magnetic hover button container for fluid interactive details
export function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    x.set(distanceX * 0.3);
    y.set(distanceY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`inline-block relative cursor-pointer focus:outline-none transition-shadow ${className}`}
    >
      {children}
    </motion.button>
  );
}
