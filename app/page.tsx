import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Wifi,
  Coffee,
  BookOpen,
  Music,
  Star,
  Clock,
  Phone,
  MapPin,
  ArrowRight,
  ChevronRight,
  Smile,
  BookMarked,
  Heart,
} from "lucide-react";
import { Section, ChapterLabel, RevealOnScroll, MagneticButton } from "@/components/Primitives";
import DishCard from "@/components/DishCard";
import EventCard from "@/components/EventCard";

export default function Home() {
  const signatures = [
    {
      name: "Café Mocha",
      description: "Rich espresso combined with artisanal dark chocolate, steamed milk, and a dusting of cocoa. A classic dark roast story.",
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
      caption: "Chapter I — The Dark Roast Story",
    },
    {
      name: "Cappuccino Tart",
      description: "Our signature dessert. A crisp pastry shell filled with espresso-infused chocolate ganache and topped with light coffee cream.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
      caption: "Chapter IV — Sweet Denouement",
    },
    {
      name: "Hot Chocolate",
      description: "Velvety, thick hot chocolate crafted with single-origin Belgian chocolate, topped with homemade toasted marshmallows.",
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800",
      caption: "Chapter II — Cozy Marginalia",
    },
  ];

  const popularDishes = [
    {
      name: "Moby Stick",
      bookInspiration: "Moby Dick",
      description: "Grilled skewers of marinated cottage cheese (or chicken), bell peppers, and onions, served with a smoked paprika dipping sauce.",
      price: 340,
      isVeg: true,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
      isSignature: true,
    },
    {
      name: "Gone Grill",
      bookInspiration: "Gone Girl",
      description: "Sourdough panini stuffed with grilled vegetables, basil pesto, and fresh mozzarella cheese, pressed until gooey and golden.",
      price: 320,
      isVeg: true,
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800",
      isSignature: true,
    },
    {
      name: "Peter Pan-cake",
      bookInspiration: "Peter Pan",
      description: "Fluffy buttermilk pancakes served with fresh berries, house-whipped butter, and premium grade-A maple syrup.",
      price: 290,
      isVeg: true,
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800",
      isSignature: false,
    },
    {
      name: "The Catcher of the Fry",
      bookInspiration: "The Catcher in the Rye",
      description: "Crispy double-cooked hand-cut potato wedges tossed in our secret bookish spice rub, served with garlic aioli.",
      price: 210,
      isVeg: true,
      image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=800",
      isSignature: false,
    },
    {
      name: "Cinnamon Hedgehog Cookies",
      bookInspiration: "Signature Recipe",
      description: "Our signature spice-infused shortbread cookies baked in the shape of little hedgehogs, dusted with cinnamon sugar.",
      price: 180,
      isVeg: true,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800",
      isSignature: true,
    },
    {
      name: "The Adventures of Pastichio",
      bookInspiration: "The Adventures of Pinocchio",
      description: "Rich, oven-baked pasta layers loaded with garden vegetables, slow-cooked marinara, and a creamy béchamel crust.",
      price: 420,
      isVeg: true,
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800",
      isSignature: false,
    },
  ];

  const featuredEvent = {
    title: "Friday Live Acoustic Sessions",
    description: "Wind down your week with candlelight, soft acoustics, and local songwriters playing intimate sets in our wooden loft. Free entry, reservation recommended.",
    date: "Every Friday Evening",
    time: "7:30 PM onwards",
    category: "music" as const,
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800",
    status: "upcoming" as const,
  };

  const reviews = [
    {
      text: "Chandigarh's beautifully kept secret. I walked in for the coffee and was completely won over by the quiet library vibe.",
      author: "Karan Johar",
      rating: 5,
    },
    {
      text: "With over 3,000 books and comfortable desks, this has become my secondary office. The Cappuccino Tart is pure poetry.",
      author: "Simran K.",
      rating: 5,
    },
    {
      text: "Pet-friendly, cozy corners, and friendly baristas who actually know literature. Love the literary puns on the menu!",
      author: "Pooja Sharma",
      rating: 5,
    },
    {
      text: "Friday night acoustics here are magical. It feels like someone's living room but with better coffee and food.",
      author: "Rahul V.",
      rating: 5,
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-espresso">
        {/* Parallax Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=1920"
            alt="Cozy bookshelves and wooden panel interior of The Hedgehog Café"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35 scale-105 transform transition-transform duration-1000 ease-cinematic"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          <RevealOnScroll>
            <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-4 block">
              Chapter 01 — The Sanctuary
            </span>
          </RevealOnScroll>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-cream tracking-tight leading-[1.15] max-w-4xl mb-6">
            <span className="animate-curtain">
              <span>Chandigarh's First</span>
            </span>{" "}
            <br className="hidden sm:inline" />
            <span className="animate-curtain" style={{ animationDelay: "0.2s" }}>
              <span className="text-amber italic">Book Café</span>
            </span>
          </h1>

          <RevealOnScroll delay={0.4}>
            <p className="text-cream/80 text-base sm:text-lg md:text-xl font-sans max-w-2xl leading-relaxed mb-10">
              A wood-panelled, book-lined sanctuary where work and play meet. Cozy desks, over 3,000 titles, acoustic music Fridays, and dishes with literary puns.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.6}>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link href="/reservations" passHref>
                <MagneticButton className="bg-amber text-espresso hover:bg-caramel font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-lg shadow-lg transition-colors">
                  Reserve a Table
                </MagneticButton>
              </Link>
              <Link
                href="/menu"
                className="text-cream hover:text-amber text-xs tracking-widest uppercase font-semibold flex items-center gap-2 py-3 px-6 hover:translate-x-1 transition-all"
              >
                View the Menu <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>

        {/* Scroll Cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-center animate-bounce hidden md:block">
          <span className="text-[10px] tracking-[0.25em] uppercase text-cream/40 block mb-2 font-mono">
            Scroll down
          </span>
          <span className="w-[1px] h-10 bg-cream/30 mx-auto block" />
        </div>
      </section>

      {/* 2. SIGNATURE COFFEE SHOWCASE (HORIZONTAL CARD PREVIEW) */}
      <Section id="signatures" className="border-b border-shadow-soft">
        <ChapterLabel chapter="Chapter 02" title="Signature Brews & Tarts" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
                Pouring Stories, <br />
                One Cup at a Time.
              </h2>
              <p className="text-muted text-base leading-relaxed mb-8">
                Every beverage we craft is an annotation. We source premium single-origin beans, roasting them to highlight subtle chocolate and warm spice notes that complement a quiet reading session.
              </p>
              <Link
                href="/menu"
                className="text-amber hover:text-espresso text-xs tracking-widest uppercase font-semibold inline-flex items-center gap-1 group"
              >
                Read full menu <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-7 flex flex-col md:flex-row gap-6 overflow-x-auto pb-4 no-scrollbar snap-inline">
            {signatures.map((sig, idx) => (
              <div
                key={sig.name}
                className="min-w-[280px] md:min-w-[300px] flex-1 bg-cream rounded-xl p-6 border border-shadow-soft flex flex-col justify-between snap-item hover:shadow-md transition-shadow duration-300"
              >
                <div>
                  <span className="text-[10px] font-mono text-amber tracking-widest uppercase mb-4 block">
                    {sig.caption}
                  </span>
                  <div className="relative h-44 w-full rounded-lg overflow-hidden mb-6 bg-espresso/5">
                    <Image
                      src={sig.image}
                      alt={sig.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 250px"
                    />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-espresso mb-2">
                    {sig.name}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {sig.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. POPULAR DISHES GRID */}
      <Section id="dishes" className="bg-paper border-b border-shadow-soft">
        <ChapterLabel chapter="Chapter 03" title="Popular Culinary Puns" />
        <div className="text-center max-w-3xl mx-auto mb-16">
          <RevealOnScroll>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-espresso">
              The Literary Cookery
            </h2>
            <p className="text-muted text-base leading-relaxed">
              We took our favorite classic books and turned them into delicious breakfast stacks, gourmet paninis, and artisanal desserts. Taste your favorite chapters.
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularDishes.map((dish, index) => (
            <RevealOnScroll key={dish.name} delay={index * 0.1}>
              <DishCard {...dish} />
            </RevealOnScroll>
          ))}
        </div>

        <div className="text-center mt-12">
          <RevealOnScroll>
            <Link href="/menu" passHref>
              <MagneticButton className="border border-espresso hover:bg-espresso hover:text-cream text-espresso font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-lg transition-colors">
                Explore Full Table of Contents
              </MagneticButton>
            </Link>
          </RevealOnScroll>
        </div>
      </Section>

      {/* 4. WORK-FRIENDLY NOTION BAND */}
      <section className="bg-espresso text-cream py-16 md:py-24 px-6 md:px-12 lg:px-24 border-b border-coffee relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-espresso to-coffee opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <ChapterLabel chapter="Chapter 04" title="Workspace & Co-Working" dark />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
              <RevealOnScroll>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6 text-cream">
                  Where Work <br />
                  and Play Meet.
                </h2>
                <p className="text-cream/75 text-sm leading-relaxed">
                  Need a spot to code, write your next novel, or brainstorm? We offer quiet workspaces, high-speed fiber Wi-Fi, power sockets near every table, and a library of 3,000+ books to inspire you.
                </p>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8">
              {[
                { icon: Wifi, title: "High-Speed Wi-Fi", desc: "Always-on fiber internet" },
                { icon: Coffee, title: "All-Day Breakfast", desc: "Coffee and stacks on lock" },
                { icon: BookOpen, title: "3,000+ Books", desc: "Free reading from our shelves" },
                { icon: BookMarked, title: "Quiet Zones", desc: "Dedicated work desks" },
                { icon: Smile, title: "Pet-Friendly", desc: "Bring your reading buddies" },
                { icon: Heart, title: "Board Games", desc: "Relax with friends after work" },
              ].map((feature, idx) => (
                <div key={feature.title} className="flex flex-col gap-3 p-4 rounded-lg bg-coffee/40 border border-coffee/30 hover:border-amber/30 transition-colors">
                  <feature.icon className="w-6 h-6 text-amber" />
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-cream">{feature.title}</h4>
                    <p className="text-xs text-cream/60 mt-1">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMMUNITY EVENTS TEASER */}
      <Section id="events" className="border-b border-shadow-soft bg-paper">
        <ChapterLabel chapter="Chapter 05" title="Community Gatherings" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-espresso mb-6">
                Beyond the Bookshelf
              </h2>
              <p className="text-muted text-base leading-relaxed">
                The Hedgehog Café is more than a restaurant—it's Chandigarh's living room. We host poetry jams, stand-up comedy nights, art exhibitions showcasing local artists, and book launches with leading authors.
              </p>
            </RevealOnScroll>
          </div>
          <div className="lg:col-span-7">
            <RevealOnScroll>
              <EventCard {...featuredEvent} />
            </RevealOnScroll>
          </div>
        </div>
        <div className="text-center">
          <Link href="/events" className="text-amber hover:text-espresso font-semibold text-xs tracking-widest uppercase inline-flex items-center gap-2 hover:translate-x-1 transition-all">
            See all upcoming & past events <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      {/* 6. REVIEWS TESTIMONIAL MARQUEE */}
      <Section id="reviews" className="bg-cream border-b border-shadow-soft">
        <ChapterLabel chapter="Chapter 06" title="Reviews & Testimonials" />
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-serif text-3xl font-bold mb-4 text-espresso">
            Quietly Loved by Locals
          </h2>
          <div className="flex items-center justify-center gap-1 text-amber">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
            <span className="text-espresso font-mono font-bold text-sm ml-2">4.3★ Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((rev, index) => (
            <RevealOnScroll key={index} delay={index * 0.1}>
              <blockquote className="bg-paper p-8 rounded-xl border border-shadow-soft shadow-xs relative flex flex-col justify-between h-full">
                <p className="text-espresso/80 text-sm leading-relaxed italic mb-6">
                  "{rev.text}"
                </p>
                <cite className="not-italic text-xs font-mono tracking-wider uppercase text-amber font-semibold">
                  — {rev.author}
                </cite>
              </blockquote>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* 7. GOOGLE MAP + VISIT SECTION */}
      <Section id="visit" className="bg-paper border-b border-shadow-soft">
        <ChapterLabel chapter="Chapter 07" title="Hours & Directions" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <RevealOnScroll>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6 text-espresso">
                Visit the Sanctuary
              </h2>
              <p className="text-muted text-sm leading-relaxed mb-8">
                Located in the heart of Sector 7-C Inner Market, Chandigarh, our café is easy to find. Walk in for a quiet reading hour, or bring your team for lunch.
              </p>

              <div className="flex flex-col gap-6 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-espresso">Our Address</h4>
                    <p className="text-muted mt-1">SCF-12, Inner Market, Sector 7-C, Chandigarh, 160019, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-espresso">Opening Hours</h4>
                    <p className="text-muted mt-1">Daily, 9:30 AM – 11:30 PM (All-day breakfast)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-amber shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-espresso">Contact Desk</h4>
                    <p className="text-muted mt-1">0172 473 0478 · +91 98769 19276</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-7 h-96 relative">
            <RevealOnScroll className="h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.5085449767223!2d76.80164231!3d30.730248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed157ecdbb7b%3A0xe21287c8d9e261f3!2sSCF-12%2C%20Inner%20Market%2C%20Sector%207-C%2C%20Chandigarh%20160019!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 rounded-xl shadow-xs"
                allowFullScreen={true}
                loading="lazy"
                title="The Hedgehog Café Sector 7-C Chandigarh Map"
              ></iframe>
            </RevealOnScroll>
          </div>
        </div>
      </Section>

      {/* 8. RESERVATION CTA BAND */}
      <section className="bg-espresso text-cream py-16 md:py-24 px-6 md:px-12 lg:px-24 text-center relative overflow-hidden">
        {/* Subtle decorative background detail */}
        <div className="absolute inset-0 opacity-10 flex items-center justify-center select-none pointer-events-none">
          <span className="font-serif text-[12vw] font-bold text-cream select-none leading-none">
            The Hedgehog
          </span>
        </div>

        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
          <RevealOnScroll>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-cream leading-tight">
              Begin a New Chapter. <br />
              Reserve Your Table.
            </h2>
            <p className="text-cream/80 text-sm md:text-base leading-relaxed mb-10 max-w-xl">
              Planning a date, an afternoon reading session, or a co-working meeting? Reserve your space to ensure your cozy spot is waiting.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link href="/reservations" passHref>
                <MagneticButton className="bg-amber text-espresso hover:bg-caramel font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-lg shadow-lg transition-colors">
                  Reserve a Table
                </MagneticButton>
              </Link>
              <a
                href="https://wa.me/919876919276?text=Hi!%20I'd%20like%20to%20book%20a%20table%20at%20The%20Hedgehog%20Caf%C3%A9."
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cream/30 bg-cream/5 text-cream hover:bg-cream hover:text-espresso font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-lg transition-all"
              >
                Instant WhatsApp Booking
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
