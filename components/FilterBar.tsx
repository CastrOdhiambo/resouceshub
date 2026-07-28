"use client";

import { Filter } from "lucide-react";

interface FilterBarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterBar({ categories, activeCategory, onCategoryChange }: FilterBarProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mr-1">
        <Filter size={14} /> Filter:
      </span>
      {["All", ...categories].map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border ${
            activeCategory === cat
              ? "bg-brand-600 text-white border-brand-600"
              : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-brand-400"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
