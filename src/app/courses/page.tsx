import CourseCard from "@/components/CourseCard";
import LoadPlanner from "@/components/LoadPlanner";
import ThemeToggle from "@/components/ThemeToggle";

// No "use client" here: this page stays a Server Component
export default function CoursesPage() {
  // CIT-U CPE 1st Sem Load Dataset (each course has a unique id)
  const courses = [
    { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
    { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
    { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
    { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
  ];

<<<<<<< HEAD
  const studentName = "Denver James";

=======
>>>>>>> 9e3d795e34e5727d960c5c86bbc99444ab70ea66
  // Total units on offer, used by the load summary as 100%
  const maxUnits = courses.reduce((sum, course) => sum + course.units, 0);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
<<<<<<< HEAD
          <div>
            <p className="text-lg font-semibold text-[#7a1f2b] dark:text-[#f0a8b3]">
              Greetings! {studentName}
            </p>
            <h1 className="text-3xl font-bold">Computer Engineering Study Load</h1>
          </div>
          <ThemeToggle />
        </div>

        <LoadPlanner maxUnits={maxUnits} courses={courses}>
=======
          <h1 className="text-3xl font-bold">Computer Engineering Study Load</h1>
          <ThemeToggle />
        </div>

        <LoadPlanner maxUnits={maxUnits}>
>>>>>>> 9e3d795e34e5727d960c5c86bbc99444ab70ea66
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                code={course.code}
                title={course.title}
                units={course.units}
              />
            ))}
          </div>
        </LoadPlanner>
      </div>
    </main>
  );
}
