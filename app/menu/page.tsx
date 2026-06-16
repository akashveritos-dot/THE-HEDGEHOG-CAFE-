"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Search, Leaf, Flame, BookOpen, Coffee, Utensils, Pizza, IceCream } from "lucide-react";
import { Section, ChapterLabel, RevealOnScroll } from "@/components/Primitives";

interface MenuItem {
  id: string;
  name: string;
  bookInspiration: string;
  description: string;
  price: number;
  isVeg: boolean;
  category: "breakfast" | "drinks" | "mains" | "pizza-pasta" | "desserts";
  image: string;
}

const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: "1",
    name: "Peter Pan-cake",
    bookInspiration: "Peter Pan",
    description: "Fluffy buttermilk pancakes served with fresh berries, house-whipped butter, and maple syrup.",
    price: 290,
    isVeg: true,
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    name: "Don Corn Bacon",
    bookInspiration: "Don Quixote",
    description: "Crispy toast topped with grilled corn, maple-glazed bacon, poached egg, and hollandaise sauce.",
    price: 340,
    isVeg: false,
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    name: "Zucchini in the Bottle",
    bookInspiration: "Genie in a Bottle",
    description: "Savory zucchini fritters layered with whipped feta, mint, and a drizzle of honey chili oil.",
    price: 280,
    isVeg: true,
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800",
  },

  // Drinks
  {
    id: "4",
    name: "Café Mocha",
    bookInspiration: "Moby Dick",
    description: "Rich espresso combined with artisanal dark chocolate, steamed milk, and a dusting of cocoa.",
    price: 220,
    isVeg: true,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "5",
    name: "Hot Chocolate",
    bookInspiration: "Cozy Stories",
    description: "Velvety, thick hot chocolate crafted with single-origin Belgian chocolate and toasted marshmallows.",
    price: 240,
    isVeg: true,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "6",
    name: "Brownie Shake",
    bookInspiration: "Charlie and the Chocolate Factory",
    description: "Double chocolate thick shake blended with chunks of our signature hedgehog fudge brownie.",
    price: 260,
    isVeg: true,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
  },

  // Mains
  {
    id: "7",
    name: "Gone Grill",
    bookInspiration: "Gone Girl",
    description: "Sourdough panini stuffed with grilled vegetables, homemade basil pesto, and fresh mozzarella cheese.",
    price: 320,
    isVeg: true,
    category: "mains",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "8",
    name: "Moby Stick",
    bookInspiration: "Moby Dick",
    description: "Grilled skewers of marinated cottage cheese, bell peppers, onions, served with a smoked pepper dip.",
    price: 340,
    isVeg: true,
    category: "mains",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "9",
    name: "On Wings of Chicken",
    bookInspiration: "On Wings of Eagles",
    description: "Succulent chicken wings glazed in a sticky, sweet barbecue sauce infused with dark coffee.",
    price: 380,
    isVeg: false,
    category: "mains",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "10",
    name: "The Himalaya",
    bookInspiration: "Kim (by Rudyard Kipling)",
    description: "Double vegetable patty burger with sharp cheddar, crisp lettuce, tomato, and house burger dressing.",
    price: 420,
    isVeg: true,
    category: "mains",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
  },

  // Pizza & Pasta
  {
    id: "11",
    name: "The Adventures of Pastichio",
    bookInspiration: "The Adventures of Pinocchio",
    description: "Rich, oven-baked pasta layers loaded with garden vegetables, slow-cooked marinara, and béchamel.",
    price: 420,
    isVeg: true,
    category: "pizza-pasta",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "12",
    name: "Peter Pannini",
    bookInspiration: "Peter Pan",
    description: "Panini pressed with grilled chicken breast, sun-dried tomatoes, and melted provolone cheese.",
    price: 320,
    isVeg: false,
    category: "pizza-pasta",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "13",
    name: "The Catcher of the Fry",
    bookInspiration: "The Catcher in the Rye",
    description: "Crispy double-cooked hand-cut potato wedges tossed in our secret bookish spice rub.",
    price: 210,
    isVeg: true,
    category: "pizza-pasta",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=800",
  },

  // Desserts
  {
    id: "14",
    name: "Cappuccino Tart",
    bookInspiration: "Signature Recipe",
    description: "Our signature dessert. Crisp pastry shell filled with espresso ganache and coffee whipped cream.",
    price: 220,
    isVeg: true,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "15",
    name: "Cinnamon Hedgehog Cookies",
    bookInspiration: "Signature Recipe",
    description: "Our signature spice-infused shortbread cookies baked in the shape of little hedgehogs.",
    price: 180,
    isVeg: true,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "16",
    name: "Mississippi Mud Cake",
    bookInspiration: "Adventures of Huckleberry Finn",
    description: "Dense, gooey chocolate mud cake served warm with a scoop of vanilla bean ice cream.",
    price: 240,
    isVeg: true,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1586040140378-b5634cb4c8fc?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "17",
    name: "Blueberry Cake",
    bookInspiration: "Blueberries for Sal",
    description: "Moist vanilla sponge cake layered with homemade wild blueberry compote and butter frosting.",
    price: 210,
    isVeg: true,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Chapters", icon: BookOpen },
  { id: "breakfast", label: "Breakfast", icon: Flame },
  { id: "drinks", label: "Coffee & Drinks", icon: Coffee },
  { id: "mains", label: "Mains", icon: Utensils },
  { id: "pizza-pasta", label: "Pizza & Pasta", icon: Pizza },
  { id: "desserts", label: "Desserts", icon: IceCream },
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // Diet filter
      if (dietFilter === "veg" && !item.isVeg) return false;
      if (dietFilter === "non-veg" && item.isVeg) return false;
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.bookInspiration.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [selectedCategory, dietFilter, searchQuery]);

  return (
    <div className="pt-24 min-h-screen bg-paper">
      {/* Editorial Page Header */}
      <header className="py-12 px-6 text-center max-w-3xl mx-auto border-b border-shadow-soft">
        <span className="text-xs tracking-[0.3em] uppercase text-amber font-mono mb-3 block">
          Table of Contents
        </span>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso leading-none">
          The Culinary Chapters
        </h1>
        <p className="text-muted text-sm md:text-base mt-4 leading-relaxed max-w-xl mx-auto">
          Witty, well-read barista creations. Our food and coffee reflect our favorite books. Open a chapter to start tasting.
        </p>
      </header>

      {/* Sticky Filters Bar */}
      <div className="sticky top-[72px] md:top-[88px] z-30 bg-paper/95 backdrop-blur-md border-b border-shadow-soft shadow-xs py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Chapter Selector */}
          <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 shrink-0 snap-inline" aria-label="Menu Chapters">
            {CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 border focus:outline-none focus:ring-1 focus:ring-amber snap-item ${
                    isActive
                      ? "bg-espresso text-cream border-espresso"
                      : "bg-cream text-espresso border-shadow-soft hover:border-amber"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </nav>

          {/* Search and Diet Filters */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-grow md:flex-grow-0 md:w-64">
              <input
                type="text"
                placeholder="Search puns or ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-cream border border-shadow-soft rounded-lg pl-9 pr-4 py-2 text-xs text-espresso placeholder-muted focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber"
              />
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Diet Toggles */}
            <div className="flex items-center border border-shadow-soft rounded-lg bg-cream overflow-hidden">
              <button
                onClick={() => setDietFilter("all")}
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider focus:outline-none ${
                  dietFilter === "all" ? "bg-espresso text-cream" : "text-espresso hover:bg-shadow-soft"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setDietFilter("veg")}
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1 focus:outline-none ${
                  dietFilter === "veg" ? "bg-emerald-800 text-cream bg-emerald-850" : "text-emerald-800 hover:bg-emerald-50"
                }`}
              >
                <Leaf className="w-3 h-3" /> Veg
              </button>
              <button
                onClick={() => setDietFilter("non-veg")}
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1 focus:outline-none ${
                  dietFilter === "non-veg" ? "bg-amber-900 text-cream bg-amber-950" : "text-amber-900 hover:bg-amber-50"
                }`}
              >
                NV
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Menu Grid Items */}
      <Section className="py-12">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredItems.map((item, index) => (
              <RevealOnScroll key={item.id} delay={(index % 3) * 0.08}>
                <article className="group relative bg-cream border border-shadow-soft rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-500 flex flex-col h-full">
                  <div className="relative h-56 w-full overflow-hidden bg-espresso/5">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-cinematic"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    
                    {/* Literary overlay */}
                    <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 text-center z-10">
                      <p className="text-[10px] text-amber font-mono uppercase tracking-widest mb-1">Inspired By</p>
                      <h4 className="font-serif text-cream text-lg font-bold italic leading-tight">
                        "{item.bookInspiration}"
                      </h4>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-serif text-lg font-bold text-espresso group-hover:text-amber transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-serif font-semibold text-espresso shrink-0 text-base">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="text-muted text-xs leading-relaxed mb-6">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-shadow-soft pt-4 mt-auto">
                      {item.isVeg ? (
                        <span className="flex items-center gap-1 text-emerald-800 text-[10px] font-semibold bg-emerald-50 border border-emerald-200/50 px-2 py-0.5 rounded">
                          <Leaf className="w-3 h-3" /> Veg
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-amber-900 text-[10px] font-semibold bg-amber-50 border border-amber-200/50 px-2 py-0.5 rounded">
                          Non-Veg
                        </span>
                      )}
                      <span className="text-[9px] text-muted tracking-wider uppercase font-mono">
                        {item.category.replace("-", " ")}
                      </span>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 max-w-md mx-auto">
            <BookOpen className="w-12 h-12 text-amber mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
              This Chapter is Blank
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              No dishes match your active filter combinations. Try adjusting your search query or choosing another book chapter.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
