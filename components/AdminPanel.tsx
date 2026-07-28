"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, Download, RotateCcw, Save, X, FolderOpen, CalendarDays } from "lucide-react";
import { Resource, DaySchedule, ScheduleItem } from "@/lib/types";
import {
  getResources,
  saveResources,
  resetResources,
  getSchedule,
  saveSchedule,
  resetSchedule,
  downloadJSON,
} from "@/lib/dataStore";

const emptyResource: Resource = {
  id: "",
  title: "",
  description: "",
  category: "",
  tags: [],
  fileUrl: "",
  fileType: "PDF",
  size: "",
  dateAdded: new Date().toISOString().slice(0, 10),
};

const emptyScheduleItem: ScheduleItem = {
  id: "",
  time: "",
  subject: "",
  type: "Lesson",
  location: "",
};

function genId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export default function AdminPanel() {
  const [tab, setTab] = useState<"resources" | "schedule">("resources");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin &amp; Quick Update</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Add or edit resources and the schedule. Changes save instantly to this browser. Use
          &ldquo;Export JSON&rdquo; and commit the file to your repo to make changes permanent for everyone.
        </p>
      </div>

      <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1 w-fit">
        <button
          onClick={() => setTab("resources")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === "resources"
              ? "bg-white dark:bg-gray-900 shadow-sm text-brand-600 dark:text-brand-300"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          <FolderOpen size={15} /> Resources
        </button>
        <button
          onClick={() => setTab("schedule")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === "schedule"
              ? "bg-white dark:bg-gray-900 shadow-sm text-brand-600 dark:text-brand-300"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          <CalendarDays size={15} /> Schedule
        </button>
      </div>

      {tab === "resources" ? <ResourceAdmin /> : <ScheduleAdmin />}
    </div>
  );
}

function ResourceAdmin() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [editing, setEditing] = useState<Resource | null>(null);
  const [tagsInput, setTagsInput] = useState("");

  useEffect(() => {
    setResources(getResources());
  }, []);

  const persist = (next: Resource[]) => {
    setResources(next);
    saveResources(next);
  };

  const startNew = () => {
    setEditing({ ...emptyResource, id: genId("res"), dateAdded: new Date().toISOString().slice(0, 10) });
    setTagsInput("");
  };

  const startEdit = (r: Resource) => {
    setEditing({ ...r });
    setTagsInput(r.tags.join(", "));
  };

  const handleSave = () => {
    if (!editing) return;
    if (!editing.title.trim() || !editing.fileUrl.trim()) {
      alert("Title and File URL are required.");
      return;
    }
    const finalResource: Resource = {
      ...editing,
      tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
    };
    const exists = resources.some((r) => r.id === finalResource.id);
    const next = exists
      ? resources.map((r) => (r.id === finalResource.id ? finalResource : r))
      : [...resources, finalResource];
    persist(next);
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this resource?")) {
      persist(resources.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={startNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium"
        >
          <Plus size={16} /> Add Resource
        </button>
        <button
          onClick={() => downloadJSON("resources.json", resources)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <Download size={16} /> Export JSON
        </button>
        <button
          onClick={() => {
            if (confirm("Reset to original bundled data? This clears your local edits.")) {
              resetResources();
              setResources(getResources());
            }
          }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      {editing && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">
              {resources.some((r) => r.id === editing.id) ? "Edit Resource" : "New Resource"}
            </h3>
            <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-600">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Title" value={editing.title} onChange={(v) => setEditing({ ...editing, title: v })} />
            <Input label="Category" value={editing.category} onChange={(v) => setEditing({ ...editing, category: v })} />
            <Input
              label="File Type"
              value={editing.fileType}
              onChange={(v) => setEditing({ ...editing, fileType: v })}
            />
            <Input label="File Size" value={editing.size} onChange={(v) => setEditing({ ...editing, size: v })} />
            <Input
              label="File URL"
              value={editing.fileUrl}
              onChange={(v) => setEditing({ ...editing, fileUrl: v })}
              className="sm:col-span-2"
            />
            <Input
              label="Tags (comma separated)"
              value={tagsInput}
              onChange={setTagsInput}
              className="sm:col-span-2"
            />
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 block mb-1">
                Description
              </label>
              <textarea
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium"
          >
            <Save size={16} /> Save
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800">
              <th className="py-2 pr-4">Title</th>
              <th className="py-2 pr-4">Category</th>
              <th className="py-2 pr-4">Type</th>
              <th className="py-2 pr-4"></th>
            </tr>
          </thead>
          <tbody>
            {resources.map((r) => (
              <tr key={r.id} className="border-b border-gray-100 dark:border-gray-900">
                <td className="py-2 pr-4 font-medium">{r.title}</td>
                <td className="py-2 pr-4 text-gray-500">{r.category}</td>
                <td className="py-2 pr-4 text-gray-500">{r.fileType}</td>
                <td className="py-2 pr-4">
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(r)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ScheduleAdmin() {
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);
  const [activeDay, setActiveDay] = useState("");
  const [editing, setEditing] = useState<ScheduleItem | null>(null);

  useEffect(() => {
    const data = getSchedule();
    setSchedule(data);
    if (data.length) setActiveDay(data[0].day);
  }, []);

  const persist = (next: DaySchedule[]) => {
    setSchedule(next);
    saveSchedule(next);
  };

  const currentDay = schedule.find((d) => d.day === activeDay);

  const startNew = () => setEditing({ ...emptyScheduleItem, id: genId("item") });
  const startEdit = (item: ScheduleItem) => setEditing({ ...item });

  const handleSave = () => {
    if (!editing || !currentDay) return;
    if (!editing.subject.trim() || !editing.time.trim()) {
      alert("Subject and Time are required.");
      return;
    }
    const exists = currentDay.items.some((i) => i.id === editing.id);
    const updatedItems = exists
      ? currentDay.items.map((i) => (i.id === editing.id ? editing : i))
      : [...currentDay.items, editing];
    const next = schedule.map((d) => (d.day === activeDay ? { ...d, items: updatedItems } : d));
    persist(next);
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    if (!currentDay) return;
    if (confirm("Delete this schedule item?")) {
      const next = schedule.map((d) =>
        d.day === activeDay ? { ...d, items: d.items.filter((i) => i.id !== id) } : d
      );
      persist(next);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={startNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium"
        >
          <Plus size={16} /> Add Item
        </button>
        <button
          onClick={() => downloadJSON("schedule.json", schedule)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <Download size={16} /> Export JSON
        </button>
        <button
          onClick={() => {
            if (confirm("Reset to original bundled data? This clears your local edits.")) {
              resetSchedule();
              setSchedule(getSchedule());
            }
          }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {schedule.map((d) => (
          <button
            key={d.day}
            onClick={() => setActiveDay(d.day)}
            className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium border ${
              activeDay === d.day
                ? "bg-brand-600 text-white border-brand-600"
                : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700"
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      {editing && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">
              {currentDay?.items.some((i) => i.id === editing.id) ? "Edit Item" : "New Item"} — {activeDay}
            </h3>
            <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-600">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Time (e.g. 08:00 - 08:40)"
              value={editing.time}
              onChange={(v) => setEditing({ ...editing, time: v })}
            />
            <Input label="Subject" value={editing.subject} onChange={(v) => setEditing({ ...editing, subject: v })} />
            <Input label="Type" value={editing.type} onChange={(v) => setEditing({ ...editing, type: v })} />
            <Input
              label="Location"
              value={editing.location}
              onChange={(v) => setEditing({ ...editing, location: v })}
            />
          </div>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium"
          >
            <Save size={16} /> Save
          </button>
        </div>
      )}

      <div className="space-y-2">
        {currentDay?.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-3 text-sm"
          >
            <div>
              <span className="font-medium">{item.subject}</span>
              <span className="text-gray-400"> &middot; {item.time} &middot; {item.location}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(item)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                <Pencil size={14} />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="text-xs font-medium text-gray-500 dark:text-gray-400 block mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
    </div>
  );
}
