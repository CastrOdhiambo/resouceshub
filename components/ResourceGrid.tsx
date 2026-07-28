"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { Resource } from "@/lib/types";
import { getResources } from "@/lib/dataStore";
import ResourceCard from "./ResourceCard";
import FilterBar from "./FilterBar";

export default function ResourceGrid() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";

  const [resources, setResources] = useState<Resource[]>([]);
  const [search, setSearch] = useState(urlQuery);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    setResources(getResources());
  }, []);

  useEffect(() => {
    setSearch(urlQuery);
  }, [urlQuery]);

  const categories = useMemo(
    () => Array.from(new Set(resources.map((r) => r.category))).sort(),
    [resources]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return resources.filter((r) => {
      const matchesCategory = activeCategory === "All" || r.category === activeCategory;
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [resources, search, activeCategory]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-bold">Resources &amp; Files</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {filtered.length} of {resources.length} resources
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Live search by title, description, or tag..."
          className="w-full sm:max-w-md px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />

        <FilterBar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <SearchX size={40} className="mb-3" />
          <p className="font-medium">No resources match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
          {filtered.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}
