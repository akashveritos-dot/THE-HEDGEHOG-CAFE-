"use client";

import React, { useState } from "react";
import { Section, ChapterLabel, RevealOnScroll, MagneticButton } from "@/components/Primitives";
import { Clock, Phone, MapPin, Mail, Instagram, Facebook, Compass, Check, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const validate = () => {
    if (!name.trim()) return "Please fill in your name.";
    if (!email.trim() || !email.includes("@")) return "Please fill in a valid email address.";
    if (!subject) return "Please choose a subject.";
    if (!message.trim()) return "Please write a message.";
    return "";
  };

  const handleSendMessage = async () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setLoading(true);

    // Mock API call delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1200);
  };

  return (
    <div className="pt-24 min-h-screen bg-paper text-espresso font-sans">
      {/* Page Header */}
      <header className="py-12 px-6 text-center max-w-3xl mx-auto border-b border-shadow-soft">
        <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-3 block">
          Chapter VII — Epilogue
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso leading-none">
          Contact the Desk
        </h1>
        <p className="text-muted text-sm md:text-base mt-4 leading-relaxed max-w-xl mx-auto">
          Need details about hosting a poetry reading, booking the co-working space, or ordering? Send us a note or call us.
        </p>
      </header>

      {/* Main Grid content */}
      <Section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Info Side Block */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <ChapterLabel chapter="Details" title="Directory & Hours" />
            
            <div className="flex flex-col gap-6 text-sm text-muted">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-espresso">Address</h4>
                  <p className="mt-1 leading-relaxed">
                    SCF-12, Inner Market, Sector 7-C, <br />
                    Chandigarh, 160019, India
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-espresso">Hours of Service</h4>
                  <p className="mt-1">Daily, 9:30 AM – 11:30 PM</p>
                  <p className="text-xs mt-0.5 text-muted">All-day breakfast & coffee</p>
                </div>
              </div>

              {/* Phones */}
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-espresso">Phone & WhatsApp</h4>
                  <p className="mt-1">0172 473 0478 (Desk Landline)</p>
                  <p className="mt-0.5 font-semibold text-espresso">+91 98769 19276 (Mobile/WA)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-espresso">Electronic Mail</h4>
                  <p className="mt-1 hover:text-amber transition-colors">
                    <a href="mailto:hello@thehedgehogcafe.com">hello@thehedgehogcafe.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Directions Block */}
            <div className="bg-cream border border-shadow-soft rounded-xl p-6 flex flex-col gap-3">
              <h4 className="font-serif text-lg font-bold text-espresso flex items-center gap-2">
                <Compass className="w-5 h-5 text-amber" /> Finding the Sanctuary
              </h4>
              <p className="text-muted text-xs leading-relaxed">
                We are nestled inside the cozy **Sector 7-C Inner Market**. If you are driving, pull into the main parking circle. We are located near the corner passage, right next to the central park trees. Look for our wooden hedgehog sign hanging above the glass door.
              </p>
            </div>
          </div>

          {/* Form Side Block */}
          <div className="lg:col-span-7 bg-cream border border-shadow-soft rounded-xl p-6 md:p-8 shadow-sm">
            <ChapterLabel chapter="Write Us" title="Send a Note" />

            {success ? (
              <div className="text-center py-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-amber/20 text-amber rounded-full flex items-center justify-center mb-6">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-espresso mb-2">Note Received</h3>
                <p className="text-muted text-sm leading-relaxed max-w-sm mb-6">
                  Thank you. Your message has been slipped under the door of the editor's desk. We'll reply within 24 hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="bg-espresso text-cream hover:bg-amber hover:text-espresso px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-lg p-4 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-espresso">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Virginia Woolf"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-espresso">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="virginia@bloomsbury.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-espresso">
                    Subject / Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber appearance-none"
                  >
                    <option value="">Select a topic</option>
                    <option value="general">General Coffee & Dining Enquiry</option>
                    <option value="host">Host an Event / Live Acoustic Gig</option>
                    <option value="art">Display My Art for Free</option>
                    <option value="catering">Corporate Co-working / Book Club Deals</option>
                    <option value="feedback">Feedback for the Baristas</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-espresso">
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Write your thoughts..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-paper border border-shadow-soft rounded-lg px-4 py-3 text-xs text-espresso focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
                  />
                </div>

                {/* Submit button */}
                <div className="mt-2">
                  <MagneticButton
                    onClick={handleSendMessage}
                    disabled={loading}
                    className="w-full bg-espresso text-cream hover:bg-amber hover:text-espresso py-4 rounded-lg font-semibold text-xs tracking-widest uppercase flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    {loading ? "Slipping note..." : "Send Message"}
                  </MagneticButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Full Map Section */}
      <section className="h-[450px] w-full border-t border-shadow-soft relative bg-espresso/5">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.5085449767223!2d76.80164231!3d30.730248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed157ecdbb7b%3A0xe21287c8d9e261f3!2sSCF-12%2C%20Inner%20Market%2C%20Sector%207-C%2C%20Chandigarh%20160019!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          className="w-full h-full border-0 filter contrast-95 saturate-75"
          allowFullScreen={true}
          loading="lazy"
          title="The Hedgehog Café Sector 7-C Chandigarh Map"
        ></iframe>
      </section>
    </div>
  );
}
