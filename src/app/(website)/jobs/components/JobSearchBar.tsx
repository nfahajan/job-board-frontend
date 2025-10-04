"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";

interface JobSearchBarProps {
  onSearchChange: (filters: any) => void;
  initialValues: {
    query: string;
    location: string;
    category: string;
  };
}

export function JobSearchBar({
  onSearchChange,
  initialValues,
}: JobSearchBarProps) {
  const [query, setQuery] = useState(initialValues.query);
  const [location, setLocation] = useState(initialValues.location);
  const [category, setCategory] = useState(initialValues.category);

  // Update local state when initialValues change (from URL params)
  useEffect(() => {
    setQuery(initialValues.query);
    setLocation(initialValues.location);
    setCategory(initialValues.category);
  }, [initialValues]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange({ query, location, category });
  };

  // Update search when inputs change (with debounce)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearchChange({ query, location, category });
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query, location, category, onSearchChange]);

  return (
    <div className="max-w-4xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Job Search Input */}
          <div className="relative col-span-2">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search your job"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
            />
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Find Jobs
          </button>
        </div>
      </form>
    </div>
  );
}
