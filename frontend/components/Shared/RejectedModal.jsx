"use client";

import { ShieldX } from "lucide-react";

// Shown when an account has been rejected. It blocks the page until the
// person presses the button (the caller signs them out).
export default function RejectedModal({ onClose, buttonLabel = "OK" }) {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="rejected-title"
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
          <ShieldX className="h-6 w-6" />
        </span>
        <h3 id="rejected-title" className="text-lg font-bold text-slate-900">
          Your account was rejected
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          The admin did not approve your account request, so you cannot use the
          dashboard. Please contact your coach at Macron Worldwide Narsingdi for
          more information.
        </p>
        <button
          autoFocus
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-red-500 py-2.5 text-sm font-bold text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
