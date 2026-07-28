import { Suspense } from "react";
import ResourceGrid from "@/components/ResourceGrid";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="text-sm text-gray-400">Loading resources...</div>}>
      <ResourceGrid />
    </Suspense>
  );
}
