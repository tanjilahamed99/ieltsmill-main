import Link from "next/link";
import { Lock } from "lucide-react";

// Shown inside the dashboard frame when the student has not been given this page.
export default function LockedPage() {
  return (
    <div className="mx-auto mt-10 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <Lock className="h-5 w-5" />
      </span>
      <h2 className="text-lg font-semibold text-slate-900">This page is locked</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Your coach has not opened this page for you yet. Ask them to give you
        access, then come back.
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800">
        Back to dashboard
      </Link>
    </div>
  );
}
