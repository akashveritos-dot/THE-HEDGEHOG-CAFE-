"use client";

import React, { useState } from "react";
import { Section, ChapterLabel, RevealOnScroll, MagneticButton } from "@/components/Primitives";
import { Calendar, Clock, Users, User, Phone, Sparkles, MessageSquare, Gift, BookOpen, Check } from "lucide-react";

export default function ReservationsPage() {
  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [occasion, setOccasion] = useState("");
  const [notes, setNotes] = useState("");

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successData, setSuccessData] = useState<{ bookingId: string } | null>(null);

  // Time slots between 9:30 AM and 11:30 PM
  const TIME_SLOTS = [
    "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM",
    "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
    "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM",
    "07:30 PM", "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM",
    "10:00 PM", "10:30 PM", "11:00 PM"
  ];

  const validate = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!phone.trim() || phone.length < 10) return "Please enter a valid 10-digit phone number.";
    if (!date) return "Please select a booking date.";
    if (!time) return "Please select a booking time.";
    return "";
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, date, time, guests, occasion, notes }),
      });
      const data = await response.json();
      if (data.success) {
        setSuccessData({ bookingId: data.bookingId });
      } else {
        setError(data.error || "Reservation failed. Please try again.");
      }
    } catch (err) {
      setError("Unable to connect to the reservation desk. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppText = () => {
    return encodeURIComponent(
      `Hi! I'd like to reserve a table at The Hedgehog Café Chandigarh:\n` +
      `• Name: ${name || "Not specified"}\n` +
      `• Phone: ${phone || "Not specified"}\n` +
      `• Date: ${date || "Not specified"}\n` +
      `• Time: ${time || "Not specified"}\n` +
      `• Guests: ${guests} Person(s)\n` +
      `• Occasion: ${occasion || "Regular Dine-in"}\n` +
      `• Special Note: ${notes || "None"}`
    );
  };

  const handleWhatsAppBooking = () => {
    const waUrl = `https://wa.me/919876919276?text=${getWhatsAppText()}`;
    window.open(waUrl, "_blank");
  };

  return (
    <div className="pt-24 min-h-screen bg-paper text-espresso">
      {/* Page Header */}
      <header className="py-12 px-6 text-center max-w-3xl mx-auto border-b border-shadow-soft">
        <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-3 block">
          Chapter VI — Reservations
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso leading-none">
          Reserve a Table
        </h1>
        <p className="text-muted text-sm md:text-base mt-4 leading-relaxed max-w-xl mx-auto">
          Reserve your reading desk or dining nook in Sector 7-C. Book online below, or send us an instant WhatsApp inquiry.
        </p>
      </header>

      <Section className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Informational block */}
          <div className="lg:col-span-4 flex flex-col gap-6 text-sm text-muted">
            <h3 className="font-serif text-xl font-bold text-espresso">Booking Guidelines</h3>
            <p className="leading-relaxed">
              To keep our space peaceful, we recommend booking table sizes above 4 guests in advance, especially for co-working or book clubs.
            </p>
            <div className="flex flex-col gap-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber" />
                <span>9:30 AM – 11:30 PM Daily</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber" />
                <span>Max Party Size: 12 Guests</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber" />
                <span>All-day breakfast & books</span>
              </div>
            </div>
            
            <div className="border-t border-shadow-soft pt-6 mt-4">
              <p className="font-semibold text-espresso mb-2">Prefer instant booking?</p>
              <button
                onClick={handleWhatsAppBooking}
                className="w-full bg-emerald-800 text-cream hover:bg-emerald-900 px-4 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors focus:outline-none"
              >
                <MessageSquare className="w-4 h-4" /> Book via WhatsApp
              </button>
            </div>
          </div>

          {/* Booking Panel */}
          <div className="lg:col-span-8 bg-cream border border-shadow-soft rounded-xl p-6 md:p-8 shadow-sm">
            
            {/* SUCCESS STATE */}
            {successData ? (
              <div className="text-center py-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-amber/20 text-amber rounded-full flex items-center justify-center mb-6">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-espresso mb-2">
                  Chapter Saved!
                </h3>
                <p className="text-muted text-sm leading-relaxed max-w-sm mb-6">
                  Your table has been reserved. We have logged your request under reference id:
                </p>
                <span className="font-mono text-lg font-bold bg-paper border border-shadow-soft px-6 py-2 rounded-lg text-amber mb-8 block select-all">
                  {successData.bookingId}
                </span>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                  <button
                    onClick={handleWhatsAppBooking}
                    className="bg-emerald-800 hover:bg-emerald-900 text-cream px-6 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors focus:outline-none"
                  >
                    <MessageSquare className="w-4 h-4" /> Notify on WhatsApp
                  </button>
                  <button
                    onClick={() => {
                      setSuccessData(null);
                      setName("");
                      setPhone("");
                      setDate("");
                      setTime("");
                      setOccasion("");
                      setNotes("");
                    }}
                    className="border border-espresso text-espresso hover:bg-espresso hover:text-cream px-6 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Reserve Another Table
                  </button>
                </div>
              </div>
            ) : (
              // FORM STATE (React controlled inputs, not a raw <form>)
              <div className="flex flex-col gap-6">
                
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-lg p-4 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-espresso flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-amber" /> Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Ernest Hemingway"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-espresso flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-amber" /> Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 9876919276"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Date */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-espresso flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber" /> Select Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
                    />
                  </div>

                  {/* Time slot */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-espresso flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber" /> Choose Time
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber appearance-none"
                    >
                      <option value="">Select a slot</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Guests */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-espresso flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber" /> Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Occasion */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-espresso flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5 text-amber" /> Occasion (Optional)
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber appearance-none"
                  >
                    <option value="">No special occasion</option>
                    <option value="Co-working Session">Co-working Session</option>
                    <option value="Book Club Meeting">Book Club Meeting</option>
                    <option value="Birthday Celebration">Birthday Celebration</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Date Night">Date Night</option>
                  </select>
                </div>

                {/* Notes */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-espresso">
                    Special Annotations / Requests
                  </label>
                  <textarea
                    rows={4}
                    placeholder="E.g., We need a desk near a power socket, or we would love to bring our pet beagle."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <MagneticButton
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-espresso text-cream hover:bg-amber hover:text-espresso w-full py-4 rounded-lg font-semibold text-xs tracking-widest uppercase flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    {loading ? "Saving Chapter..." : "Confirm Reservation"}
                  </MagneticButton>
                  <button
                    onClick={handleWhatsAppBooking}
                    className="border border-emerald-800 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 w-full py-4 rounded-lg font-semibold text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-colors focus:outline-none"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-800" /> Book Instantly via WA
                  </button>
                </div>

              </div>
            )}
            
          </div>
        </div>
      </Section>
    </div>
  );
}
