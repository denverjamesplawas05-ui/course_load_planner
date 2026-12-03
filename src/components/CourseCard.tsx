"use client"; // Line 1: this card uses useState and onClick, so it must be a Client Component

import { useState } from "react";
import { matchesQuery, useLoad } from "@/components/LoadPlanner";

// Typed props: the shape of the data the Server Page passes down
interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  // Each card instance gets its own Boolean state, so cards toggle independently
  const [isEnrolled, setIsEnrolled] = useState(false);
  const { changeLoad, query } = useLoad();

  // Search feature: hide the card instead of removing it, so its enrolled state is kept
  const isVisible = matchesQuery(code, title, query);

  function handleToggle() {
    const nextValue = !isEnrolled;
    setIsEnrolled(nextValue);
    changeLoad(units, nextValue); // tell the load summary (personal feature)
  }

  return (
    <article
      className={`${isVisible ? "flex" : "hidden"} flex-col justify-between gap-4 rounded-lg border-2 bg-white p-4 transition-colors dark:bg-slate-900 ${
        isEnrolled
          ? "border-[#7a1f2b] dark:border-[#e08a97]"
          : "border-slate-300 dark:border-slate-700"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-400">{code}</p>
          {isEnrolled && (
            <span className="rounded-full bg-[#f3c64d] px-2 py-0.5 text-xs font-semibold text-slate-900">
              Active Load
            </span>
          )}
        </div>
        <h2 className="mt-1 text-lg font-semibold leading-snug">{title}</h2>
        <p className="mt-1 text-base text-slate-700 dark:text-slate-300">
          {units} {units === 1 ? "unit" : "units"}
        </p>
      </div>

      <button
        type="button"
        onClick={handleToggle}
        className={`min-h-12 w-full rounded-md px-4 py-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1f2b] dark:focus-visible:outline-[#f0a8b3] ${
          isEnrolled
            ? "border-2 border-[#7a1f2b] bg-white text-[#7a1f2b] hover:bg-rose-50 dark:border-[#e08a97] dark:bg-slate-900 dark:text-[#f0a8b3] dark:hover:bg-slate-800"
            : "bg-[#7a1f2b] text-white hover:bg-[#641923] dark:bg-[#a52a3c] dark:hover:bg-[#8f2433]"
        }`}
      >
        {isEnrolled ? "✅ Enrolled (Click to Drop)" : "➕ Enroll Now"}
      </button>
    </article>
  );
}
