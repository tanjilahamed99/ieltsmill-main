"use client";

// Full-screen frame for exam pages. The student layout wraps every page in the
// dashboard sidebar; an exam needs the whole screen, so we cover it.
export default function ExamFrame({ children }) {
  return (
    <div className="fixed inset-0 z-[9999] overflow-auto bg-white">{children}</div>
  );
}
