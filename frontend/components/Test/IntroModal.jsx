"use client";
import React from "react";

export default function IntroModal({ onStart, num, type }) {
  // Determine the content based on the test type
  const isWriting = type === "writing";
  
  const title = isWriting 
    ? `Writing Test ${num || 1} (Online Test)` 
    : `Listening Test ${num || 1} (Online Test)`;
    
  const subtitle = isWriting 
    ? "60 minutes · 2 parts · Academic Writing" 
    : "30 minutes · 4 parts · Academic Listening";

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-[480px] overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Accent Gradient Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500" />
        
        <div className="p-6 sm:p-8">
          {/* Header Section */}
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 shadow-md">
              <span className="text-xl font-bold text-white">E</span>
            </div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Full IELTS Test 1 — Academic
            </p>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              {title}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-slate-500">
              {subtitle}
            </p>
          </div>

          {/* Instructions Section (Replaced yellow box) */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
              Before you begin
            </h3>
            
            <ul className="space-y-3 text-sm text-slate-600">
              {isWriting ? (
                <>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] text-blue-600">✓</span>
                    <span><strong className="font-semibold text-slate-900">Part 1</strong> — Summarise the charts in at least <strong className="text-slate-900">150 words</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] text-blue-600">✓</span>
                    <span><strong className="font-semibold text-slate-900">Part 2</strong> — Write an essay of at least <strong className="text-slate-900">250 words</strong></span>
                  </li>
                </>
              ) : (
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] text-blue-600">✓</span>
                  <span>Answer all <strong className="font-semibold text-slate-900">40 questions</strong> as you listen to the audio.</span>
                </li>
              )}
              
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] text-slate-600">→</span>
                <span>Use the arrows at the bottom to switch between parts.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] text-slate-600">→</span>
                <span>Word count is tracked in the bottom bar.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] text-slate-600">→</span>
                <span>Select any prompt text to highlight or add notes.</span>
              </li>
            </ul>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={onStart}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-900 px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-indigo-950 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-900/20 active:scale-[0.98]"
          >
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Start Writing Test
          </button>
        </div>
      </div>
    </div>
  );
}