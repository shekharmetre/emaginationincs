'use client';

import { useState, useRef } from 'react';
import { LucideIcon, Camera, Calendar, Mic, Utensils, Palette, Music } from 'lucide-react';
import { ScrollableCardWrapper } from '@/components/ui/scrollable-wrapper';
import { motion } from 'framer-motion';

interface Category {
  name: string;
  icon: LucideIcon;
  color: string;
  count: string;
}

const categories = [
  { name: "Photographers", icon: Camera, color: "text-red-500", count: "250+" },
  { name: "Event Planners", icon: Calendar, color: "text-primary", count: "180+" },
  { name: "DJs", icon: Mic, color: "text-purple-500", count: "120+" },
  { name: "Caterers", icon: Utensils, color: "text-green-500", count: "300+" },
  { name: "Decorators", icon: Palette, color: "text-blue-500", count: "90+" },
  { name: "Musicians", icon: Music, color: "text-indigo-500", count: "150+" },
];

export default function CategorySelection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Photographers');
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const handleSelectCategory = (name: string) => {
    setSelectedCategory(name);
  };

  return (
    <div className="relative md:mt-5 bg-[#1c1c1e] max-w-7xl mx-auto">
      <ScrollableCardWrapper className="!p-0">
        <div ref={navRef} className="flex items-center relative">
          {categories.map(({ icon: Icon, name }) => {
            const isSelected = selectedCategory === name;
            const isHovered = hoveredCategory === name;
            return (
              <motion.div
                key={name}
                onClick={() => handleSelectCategory(name)}
                onHoverStart={() => setHoveredCategory(name)}
                onHoverEnd={() => setHoveredCategory(null)}
                className="min-w-[100px] relative px-4 py-2 cursor-pointer z-10 flex flex-col items-center gap-2"
                animate={{ color: isSelected ? '#FFFFFF' : '#FFFFFF80' }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col items-center gap-2 whitespace-nowrap">
                  <Icon className={`h-5 w-5 transition-colors ${isSelected ? 'text-white' : 'text-[#FFE797]'}`} />
                  <span className="text-sm font-medium">{name}</span>
                </div>
                {isSelected && (
                  <motion.div
                    layoutId="selected-background"
                    className="absolute inset-0 bg-[#C1856D] rounded-md"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                {isHovered && !isSelected && (
                  <motion.div
                    className="absolute inset-0 bg-white/10 rounded-xl"
                    style={{ zIndex: -1 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </ScrollableCardWrapper>
    </div>
  );
}