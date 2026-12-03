"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// ---------- Personal feature 2: course search helper ----------
// True when the search text appears in the course code or title (ignores case and extra spaces)
export function matchesQuery(code: string, title: string, query: string) {
  const search = query.trim().toLowerCase();
  return `${code} ${title}`.toLowerCase().includes(search);
}

// ---------- Shared state for the cards ----------
interface LoadContextValue {
  changeLoad: (units: number, isNowEnrolled: boolean) => void;
  query: string;
}

// Defaults let a CourseCard still work if it is used outside a planner
const LoadContext = createContext<LoadContextValue>({
  changeLoad: () => {},
  query: "",
});

export function useLoad() {
  return useContext(LoadContext);
}

interface LoadPlannerProps {
  maxUnits: number; // total units of all four courses, computed on the server
  courses: { code: string; title: string }[]; // used to count search matches
  children: ReactNode; // the grid of cards rendered by the Server Page
}

export default function LoadPlanner({ maxUnits, courses, children }: LoadPlannerProps) {
  // ---------- Personal feature 1: enrolled-units total ----------
  const [enrolledUnits, setEnrolledUnits] = useState(0);
  const [enrolledCount, setEnrolledCount] = useState(0);
  // ---------- Personal feature 2: course search ----------
  const [query, setQuery] = useState("");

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

  const matchCount = courses.filter((course) =>
    matchesQuery(course.code, course.title, query)
  ).length;

  return (
    <LoadContext.Provider value={{ changeLoad, query }}>
      <section
        aria-live="polite"
        className="mb-6 rounded-lg border-2 border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
      >
        <p className="text-base text-slate-700 dark:text-slate-300">Enrolled units</p>
        <p className="text-3xl font-bold">
          {enrolledUnits}{" "}
          <span className="text-xl font-semibold text-slate-600 dark:text-slate-400">of {maxUnits}</span>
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

      <div className="mb-4">
        <label htmlFor="course-search" className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">
          Search courses
        </label>
        <input
          id="course-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type a course code or title, e.g. CPE or Software"
          className="min-h-12 w-full rounded-md border-2 border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1f2b] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:outline-[#f0a8b3]"
        />
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400" aria-live="polite">
          Showing {matchCount} of {courses.length} courses
        </p>
      </div>

      {children}

      {matchCount === 0 && (
        <p className="mt-4 rounded-lg border-2 border-dashed border-slate-300 p-4 text-base text-slate-700 dark:border-slate-600 dark:text-slate-300">
          No courses match &ldquo;{query.trim()}&rdquo;.
        </p>
      )}
    </LoadContext.Provider>
  );
}
