"use client";

import { Mic, Search } from "lucide-react";
import { useState, useRef } from "react";

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}
interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}
interface SpeechRecognition extends EventTarget {
  new(): SpeechRecognition;
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function SearchForm({
  className,
  onSearch,
  suggestions = [],
}: {
  className?: string;
  onSearch: (query: string) => void;
  suggestions?: string[];
}) {
  const [searchValue, setSearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(searchValue);
    setShowSuggestions(false);
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input not supported in this browser.");
      return;
    }

    const recognition: SpeechRecognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;

      // ✅ Update input with voice text
      setSearchValue(transcript);

      // ✅ Show autocomplete suggestions based on voice text
      setShowSuggestions(true);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error("Speech recognition error:", event.error);
    };

    recognition.start();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchValue(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
  };

  const filteredSuggestions =
    suggestions.filter((s) =>
      s.toLowerCase().includes(searchValue.toLowerCase())
    ) || [];

  return (
    <div className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex items-center justify-between rounded-2xl bg-muted px-1 py-1 ${className}`}
      >
        <input
          type="text"

          placeholder="Search..."
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value);
            setShowSuggestions(true);
          }}
          className="md:flex-1 p-1 py-2 text-black border-none outline-none bg-muted focus:ring-0"
        />
        <div className="flex items-center gap-2 md:pl-2">
          <button type="submit" className="bg-orange-500 p-2 rounded-full">
            <Search className="h-4 w-4 text-white" />
          </button>
          {/* <button
            type="button"
            onClick={handleVoiceInput}
            className="bg-gray-200 p-2 rounded-full"
          >
            <Mic className="h-4 w-4" />
          </button> */}
        </div>
      </form>

      {showSuggestions && filteredSuggestions.length > 0 && (
        <ul className="absolute left-0 right-0 mt-1 text-black rounded-md bg-white shadow-lg z-10">
          {filteredSuggestions.map((s, i) => (
            <li
              key={i}
              onClick={() => handleSuggestionClick(s)}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100"
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
