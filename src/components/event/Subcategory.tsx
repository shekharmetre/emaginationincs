"use client";

import { useState } from "react";
import { ChevronDownIcon, X } from "lucide-react";

const categories = [
  {
    name: "Location",
    subcategories: ["Indoor Events", "Outdoor Events", "Destination Events"],
  },
  {
    name: "Event Type",
    subcategories: [
      "Corporate Events",
      "Wedding & Engagement",
      "Birthday Parties",
      "Home Functions",
    ],
  },
  {
    name: "Services",
    subcategories: [
      "Venue Decoration",
      "Catering",
      "Photography",
      "Entertainment",
    ],
  },
  {
    name: "Themes",
    subcategories: [
      "Luxury & Premium",
      "Minimal & Elegant",
      "Traditional & Cultural",
      "Modern & Trendy",
    ],
  },
];

export function SubcategoriesSelector() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="mt-6">
      {/* Horizontal scroll */}
      <div className="flex overflow-x-auto  md:max-w-5xl w-full gap-2 no-scrollbar">
        {categories.map((category, i) => (
          <div className="flex gap-1 items-center border-[#DCCFC0] border-1 text-white rounded-xl">
            <button
              key={i}
              onClick={() => setActiveCategory(category.name)}
              className="flex-none px-4 py-2 text-sm rounded-xl"
            >
              {category.name}
            </button>
            <ChevronDownIcon />
          </div>
        ))}

      </div>

      {/* Modal / Bottom Sheet */}
      {activeCategory && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-sm">
          <div
            className="bg-white rounded-t-2xl md:rounded-2xl shadow-lg w-full md:w-[500px] max-h-[70%] overflow-y-auto p-5
            animate-slide-up md:animate-fade-in"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                {activeCategory}
              </h2>
              <button
                onClick={() => setActiveCategory(null)}
                className="p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Subcategories */}
            <div className="flex flex-wrap gap-3">
              {categories
                .find((c) => c.name === activeCategory)
                ?.subcategories.map((sub, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveCategory(null)}
                    className="px-4 py-3 rounded-xl bg-gradient-to-r from-orange-400 to-pink-500 text-white 
                      hover:opacity-90 transition text-sm text-left"
                  >
                    {sub}
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Animations */}

    </div>
  );
}
