import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Course Load Planner",
  description: "Enroll in and drop CIT-U CPE courses and track your unit load.",
};

// Runs before the page paints so a saved or system dark theme never flashes white.
// Uses the saved choice if there is one, otherwise the device's color scheme.
const themeInitScript = `(function () {
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (dark) document.documentElement.classList.add("dark");
  } catch (e) {}
})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
