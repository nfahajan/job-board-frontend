"use client";

import { useState, useEffect } from "react";
import {
  Briefcase,
  Calendar,
  GraduationCap,
  DollarSign,
  Tag,
  X,
} from "lucide-react";

interface JobSidebarProps {
  filters: any;
  onFilterChange: (filters: any) => void;
}

export function JobSidebar({ filters, onFilterChange }: JobSidebarProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  // Sync local state with parent filters
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  // Backend enum values for JobType
  const jobTypes = [
    { id: "all", label: "All Types" },
    { id: "FULL_TIME", label: "Full Time" },
    { id: "PART_TIME", label: "Part Time" },
    { id: "CONTRACT", label: "Contract" },
    { id: "INTERNSHIP", label: "Internship" },
    { id: "TEMPORARY", label: "Temporary" },
    { id: "REMOTE", label: "Remote" },
  ];

  const dateOptions = [
    { id: "all", label: "All" },
    { id: "last-hour", label: "Last Hour" },
    { id: "last-24", label: "Last 24 Hour" },
    { id: "last-7", label: "Last 7 Days" },
    { id: "last-14", label: "Last 14 Days" },
    { id: "last-30", label: "Last 30 Days" },
  ];

  const availableTags = [
    "App",
    "Administrative",
    "Android",
    "Wordpress",
    "Design",
    "React",
    "Node.js",
    "Python",
    "JavaScript",
    "PHP",
    "Laravel",
    "Vue.js",
  ];

  const handleJobTypeChange = (jobTypeId: string) => {
    // For radio buttons, we only allow one selection at a time
    // If "all" is selected, clear the job type filter
    const newFilters = {
      ...localFilters,
      jobType: jobTypeId === "all" ? [] : [jobTypeId],
    };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDateChange = (dateId: string) => {
    const newFilters = { ...localFilters, datePosted: dateId };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleExperienceChange = (expId: string) => {
    const updatedExp = localFilters.experienceLevel.includes(expId)
      ? localFilters.experienceLevel.filter((id: string) => id !== expId)
      : [...localFilters.experienceLevel, expId];

    const newFilters = { ...localFilters, experienceLevel: updatedExp };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSalaryChange = (range: number[]) => {
    const newFilters = { ...localFilters, salaryRange: range };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleTagToggle = (tag: string) => {
    const updatedTags = localFilters.tags.includes(tag)
      ? localFilters.tags.filter((t: string) => t !== tag)
      : [...localFilters.tags, tag];

    const newFilters = { ...localFilters, tags: updatedTags };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    const resetFilters = {
      query: "",
      location: "",
      category: "",
      jobType: [],
      datePosted: "all",
      experienceLevel: [],
      salaryRange: [0, 1000000],
      tags: [],
    };
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="space-y-6">
      {/* Clear All Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={clearAllFilters}
          className="text-red-500 hover:text-red-600 text-sm font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Job Type Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center mb-4">
          <Briefcase className="w-5 h-5 text-gray-500 mr-2" />
          <h4 className="font-semibold text-gray-900">Job Type</h4>
        </div>
        <div className="space-y-3">
          {jobTypes.map((type) => (
            <label key={type.id} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="jobType"
                checked={
                  type.id === "all"
                    ? localFilters.jobType.length === 0
                    : localFilters.jobType.includes(type.id)
                }
                onChange={() => handleJobTypeChange(type.id)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-3 text-gray-700">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date Posted Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center mb-4">
          <Calendar className="w-5 h-5 text-gray-500 mr-2" />
          <h4 className="font-semibold text-gray-900">Date Posted</h4>
        </div>
        <div className="space-y-3">
          {dateOptions.map((option) => (
            <label key={option.id} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="datePosted"
                checked={localFilters.datePosted === option.id}
                onChange={() => handleDateChange(option.id)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-3 text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Salary Range Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center mb-4">
          <DollarSign className="w-5 h-5 text-gray-500 mr-2" />
          <h4 className="font-semibold text-gray-900">Salary</h4>
        </div>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="1000000"
            step="5000"
            value={localFilters.salaryRange[1]}
            onChange={(e) => handleSalaryChange([0, parseInt(e.target.value)])}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>$0</span>
            <span>${localFilters.salaryRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Tags Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center mb-4">
          <Tag className="w-5 h-5 text-gray-500 mr-2" />
          <h4 className="font-semibold text-gray-900">Tags</h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagToggle(tag)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                localFilters.tags.includes(tag)
                  ? "bg-blue-100 text-blue-600 border border-blue-200"
                  : "bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Recruiting Promotion Card */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
          <Briefcase className="w-8 h-8 text-blue-600" />
        </div>
        <h5 className="font-semibold text-gray-900 mb-2">Recruiting?</h5>
        <p className="text-sm text-gray-600 mb-4">
          Advertise your jobs to millions of monthly users and search 15.8
          million CVs in our database.
        </p>
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          Start Recruiting Now
        </button>
      </div>
    </div>
  );
}
