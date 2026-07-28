"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock, MapPin, LayoutList, Rows3 } from "lucide-react";
import { DaySchedule } from "@/lib/types";
import { getSchedule } from "@/lib/dataStore";

const typeColors: Record<string, string> = {
  Lesson: "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300",
  Meeting: "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  Activity: "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  Assessment: "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  Club: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  Admin: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
};

export default function ScheduleView() {
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);
  const [activeDay, setActiveDay] = useState<string>("");
  const [view, setView] = useState<"daily" | "weekly">("daily");

  useEffect(() => {
    const data = getSchedule();
    setSchedule(data);
    if (data.length > 0) setActiveDay(data[0].day);
  }, []);

  const activeDaySchedule = useMemo(
    () => schedule.find((d) => d.day === activeDay),
    [schedule, activeDay]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Schedule &amp; Timetable</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            View daily or full weekly schedules.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setView("daily")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              view === "daily"
                ? "bg-white dark:bg-gray-900 shadow-sm text-brand-600 dark:text-brand-300"
                : "text-gray-500 dark:text-gray-400"
            }`}
          >
            <Rows3 size={15} /> Daily
          </button>
          <button
            onClick={() => setView("weekly")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              view === "weekly"
                ? "bg-white dark:bg-gray-900 shadow-sm text-brand-600 dark:text-brand-300"
                : "text-gray-500 dark:text-gray-400"
            }`}
          >
            <LayoutList size={15} /> Weekly
          </button>
        </div>
      </div>

      {view === "daily" ? (
        <div>
          <div className="flex gap-1.5 overflow-x-auto pb-2 mb-4">
            {schedule.map((d) => (
              <button
                key={d.day}
                onClick={() => setActiveDay(d.day)}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  activeDay === d.day
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700"
                }`}
              >
                {d.day}
              </button>
            ))}
          </div>

          <div className="space-y-3 animate-fade-in">
            {activeDaySchedule?.items.length ? (
              activeDaySchedule.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4"
                >
                  <div className="flex items-center gap-1.5 text-sm font-medium text-gray-500 dark:text-gray-400 w-36 shrink-0">
                    <Clock size={14} />
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.subject}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <MapPin size={12} /> {item.location}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      typeColors[item.type] ?? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                    }`}
                  >
                    {item.type}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm py-8 text-center">No items scheduled for this day.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
          {schedule.map((d) => (
            <div
              key={d.day}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4"
            >
              <h3 className="font-semibold mb-3">{d.day}</h3>
              <div className="space-y-2.5">
                {d.items.map((item) => (
                  <div key={item.id} className="text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{item.subject}</span>
                      <span
                        className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                          typeColors[item.type] ?? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                        }`}
                      >
                        {item.type}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">{item.time} &middot; {item.location}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
