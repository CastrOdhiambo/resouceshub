"use client";

import { Download, FileText, Sheet, FileType2, File as FileIcon } from "lucide-react";
import { Resource } from "@/lib/types";

const fileIcons: Record<string, JSX.Element> = {
  PDF: <FileText size={20} />,
  XLSX: <Sheet size={20} />,
  DOCX: <FileType2 size={20} />,
};

export default function ResourceCard({ resource }: { resource: Resource }) {
  const icon = fileIcons[resource.fileType] ?? <FileIcon size={20} />;

  return (
    <div className="card-hover group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="w-10 h-10 rounded-lg bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
          {resource.fileType}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-base leading-snug mb-1">{resource.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
          {resource.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400">
        <span>{resource.size}</span>
        <span>{resource.dateAdded}</span>
      </div>

      <a
        href={resource.fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition-colors"
      >
        <Download size={16} />
        Download
      </a>
    </div>
  );
}
