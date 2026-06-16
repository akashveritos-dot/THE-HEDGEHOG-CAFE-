"use client";

import React from "react";
import { MessageSquare } from "lucide-react";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi there! I'd love to ask about booking a table, hosting an event, or ordering from The Hedgehog Café. Can you help me?"
  );
  const waUrl = `https://wa.me/919876919276?text=${message}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-amber text-espresso p-4 rounded-full shadow-lg hover:bg-caramel hover:scale-110 active:scale-95 transition-all duration-300 group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber focus-visible:ring-espresso"
    >
      {/* Pulse effect rings */}
      <span className="absolute inset-0 rounded-full bg-amber/30 animate-ping opacity-75 group-hover:animate-none pointer-events-none" />

      {/* Elegant Message & Icon */}
      <div className="relative flex items-center gap-2">
        <MessageSquare className="w-6 h-6 stroke-[2]" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-cinematic text-xs font-semibold uppercase tracking-wider whitespace-nowrap pr-0 group-hover:pr-1">
          Chat With Us
        </span>
      </div>
    </a>
  );
}
