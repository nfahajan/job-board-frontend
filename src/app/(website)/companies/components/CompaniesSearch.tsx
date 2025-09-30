"use client";

import { useState } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";

interface CompaniesSearchProps {
  filters: {
    keywords: string;
    location: string;
    radius: number;
    category: string;
    foundationDate: [number, number];
  };
  onFilterChange: (filters: any) => void;
}

export function CompaniesSearch({
  filters,
  onFilterChange,
}: CompaniesSearchProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const categories = [
    "Choose a category",
    "Accounting / Finance",
    "Technology",
    "Marketing",
    "Design",
    "Healthcare",
    "Education",
    "E-commerce",
    "Consulting",
    "Media & Entertainment",
    "Real Estate",
    "Non-profit",
  ];

  const handleInputChange = (field: string, value: any) => {
    const newFilters = { ...localFilters, [field]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRangeChange = (field: string, value: number, index: number) => {
    if (field === "foundationDate") {
      const newRange = [...localFilters.foundationDate] as [number, number];
      newRange[index] = value;
      handleInputChange(field, newRange);
    } else {
      handleInputChange(field, value);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      {/* Search by Keywords */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Search by Keywords
        </h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Job title, keywords, or company"
            value={localFilters.keywords}
            onChange={(e) => handleInputChange("keywords", e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
      </div>

      {/* Location */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Location</h3>
        <div className="space-y-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="City or postcode"
              value={localFilters.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>

          {/* Radius Slider */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Radius around selected destination
            </label>
            <div className="px-3">
              <input
                type="range"
                min="0"
                max="200"
                value={localFilters.radius}
                onChange={(e) =>
                  handleInputChange("radius", parseInt(e.target.value))
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${localFilters.radius / 2}%, #e5e7eb ${localFilters.radius / 2}%, #e5e7eb 100%)`,
                }}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0km</span>
                <span className="font-medium text-blue-600">
                  {localFilters.radius}km
                </span>
                <span>200km</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Category</h3>
        <div className="relative">
          <select
            value={localFilters.category}
            onChange={(e) => handleInputChange("category", e.target.value)}
            className="w-full appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            {categories.map((category) => (
              <option
                key={category}
                value={category === "Choose a category" ? "" : category}
              >
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Foundation Date */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Foundation Date
        </h3>
        <div className="px-3">
          <div className="relative">
            <input
              type="range"
              min="1900"
              max="2028"
              value={localFilters.foundationDate[0]}
              onChange={(e) =>
                handleRangeChange("foundationDate", parseInt(e.target.value), 0)
              }
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider mb-4"
              style={{
                background: `linear-gradient(to right, #e5e7eb 0%, #e5e7eb ${((localFilters.foundationDate[0] - 1900) / 128) * 100}%, #3b82f6 ${((localFilters.foundationDate[0] - 1900) / 128) * 100}%, #3b82f6 ${((localFilters.foundationDate[1] - 1900) / 128) * 100}%, #e5e7eb ${((localFilters.foundationDate[1] - 1900) / 128) * 100}%, #e5e7eb 100%)`,
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>1900</span>
            <span className="font-medium text-blue-600">
              {localFilters.foundationDate[0]} -{" "}
              {localFilters.foundationDate[1]}
            </span>
            <span>2028</span>
          </div>
        </div>
      </div>
    </div>
  );
}
