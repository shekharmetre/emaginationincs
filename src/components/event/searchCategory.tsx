"use client";
import { SearchForm } from "@/components/ui/searchForm";
import { useState } from "react";

export function SearchCategory() {
  const [lastQuery, setLastQuery] = useState("");

  const eventSuggestions = [
    "Best event planner for corporate events",
    "Affordable wedding planners near me",
    "Event planning for small home functions",
    "Top birthday party decorators",
    "Engagement event planning services",
    "Luxury wedding event organizers",
    "Festival celebration event planner",
    "School annual day event management",
    "College fest event organizers",
    "Professional conference event planning",
    "Housewarming party decorators",
    "Baby shower event planning",
    "Retirement party event planner",
    "Cultural program event organizers",
    "Fashion show event management",
    "Charity fundraiser event planning",
    "Music concert event organizers",
    "Exhibition and trade fair planners",
    "Private dinner party event planning",
    "Destination wedding event planner",
  ];

  return (
    <div className="mt-5 px-3 text-white">
      {/* Heading */}
      <div className="flex items-center md:gap-5 gap-2">
        <div className="rounded-full w-8 h-8 bg-white/20 flex items-center justify-center">
          🎉
        </div>
        <h1 className="text-[16px] font-semibold">
          What are you looking for today?
        </h1>
      </div>

      {/* Search Form */}
      <SearchForm
        className="mt-3 w-full px-2"
        suggestions={eventSuggestions}
        onSearch={(query) => {
          console.log("User searched:", query);
          setLastQuery(query);
        }}
      />

      {/* Static suggestion chips */}
      <div className="flex overflow-x-auto md:max-w-5xl w-full gap-2 mt-4 no-scrollbar">
        {eventSuggestions.slice(0, 20).map((suggestion, i) => (
          <button
            key={i}
            onClick={() => setLastQuery(suggestion)}
            className="flex-none px-3 py-2 text-sm rounded-xl 
                 bg-gradient-to-r from-orange-500 to-pink-500 text-white 
                 hover:opacity-90 transition 
                 min-w-[60%] md:min-w-fit truncate"
          >
            {suggestion}
          </button>
        ))}
      </div>


    </div>
  );
}
