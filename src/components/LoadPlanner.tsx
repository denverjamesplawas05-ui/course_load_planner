"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// ---------- Shared load state (the personal feature) ----------
interface LoadContextValue {
  changeLoad: (units: number, isNowEnrolled: boolean) => void;
}

// Default does nothing, so a CourseCard still works if used outside a planner
const LoadContext = createContext<LoadContextValue>({ changeLoad: () => {} });

export function useLoad() {
  return useContext(LoadContext);
}

interface LoadPlannerProps {
  maxUnits: number; // total units of all four courses, computed on the server
  children: ReactNode; // the grid of cards rendered by the Server Page
}

export default function LoadPlanner({ maxUnits, children }: LoadPlannerProps) {
  const [enrolledUnits, setEnrolledUnits] = useState(0);
  const [enrolledCount, setEnrolledCount] = useState(0);

  function changeLoad(units: number, isNowEnrolled: boolean) {
    // Functional updates read the latest value, so rapid clicks never lose a change
    setEnrolledUnits((prev) => prev + (isNowEnrolled ? units : -units));
    setEnrolledCount((prev) => prev + (isNowEnrolled ? 1 : -1));
  }

  const percent = maxUnits === 0 ? 0 : Math.round((enrolledUnits / maxUnits) * 100);
  const status =
    enrolledCount === 0
      ? "No courses enrolled yet"
      : enrolledUnits === maxUnits
        ? "Full load: every course is enrolled"
        : "Partial load";

  return (
    <LoadContext.Provider value={{ changeLoad }}>
      <section
        aria-live="polite"
        className="mb-6 rounded-lg border-2 border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
      >
        <p className="text-base text-slate-700 dark:text-slate-300">Enrolled units</p>
        <p className="text-3xl font-bold">
          {enrolledUnits} <span className="text-xl font-semibold text-slate-600 dark:text-slate-400">of {maxUnits}</span>
        </p>
        <div
          role="progressbar"
          aria-label="Enrolled units"
          aria-valuemin={0}
          aria-valuemax={maxUnits}
          aria-valuenow={enrolledUnits}
          className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
        >
          <div
            className="h-full bg-[#7a1f2b] transition-[width] dark:bg-[#e08a97]"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          {status} ({enrolledCount} {enrolledCount === 1 ? "course" : "courses"})
        </p>
      </section>

      {children}
    </LoadContext.Provider>
  );
}
