"use client";

import Link from "next/link";
import {
  BookOpen,
  PenLine,
  Clock,
  Award,
  Play,
} from "lucide-react";

const GRAD = "linear-gradient(135deg,#EF4444,#F97316)";

/** Main call-to-action card: go to the article practice library. */
export function PracticeHero() {
  const tiles = [BookOpen, PenLine, Clock, Award];
  return (
    <section className="relative overflow-hidden rounded-2xl p-6 sm:p-8 text-white bg-gradient-to-br from-[#0F172A] via-[#16213E] to-[#1E293B]">
      <div
        className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full opacity-20 blur-3xl"
        style={{ background: GRAD }}
      />
      <div className="relative grid sm:grid-cols-[auto_1fr] gap-6 items-center">
        <div className="grid grid-cols-2 gap-3 w-fit">
          {tiles.map((Icon, i) => (
            <span
              key={i}
              className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center">
              <Icon className="w-5 h-5 text-white/80" />
            </span>
          ))}
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-semibold">
            Practise with articles
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 max-w-md">
            Reading passages and writing prompts from your coaches, with
            vocabulary and model answers.
          </p>

          <Link
            href="/article"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors">
            <Play className="w-4 h-4" fill="currentColor" />
            Open articles
          </Link>
        </div>
      </div>
    </section>
  );
}

function Mini({ label, value }) {
  return (
    <div className="flex-1 text-center">
      <p className="text-lg font-bold text-slate-900">{value}</p>
      <p className="text-[11px] text-slate-400">{label}</p>
    </div>
  );
}

const STATUS_STYLE = {
  approved: "bg-emerald-50 text-emerald-600",
  pending: "bg-amber-50 text-amber-600",
  reject: "bg-red-50 text-red-600",
};

/** Small profile card with the student's name and headline numbers. */
export function ProfileCard({ user, stats }) {
  const status = user?.status || "approved";
  return (
    <aside className="rounded-2xl bg-white border border-slate-100 overflow-hidden">
      <div
        className="h-24"
        style={{
          background:
            "linear-gradient(135deg,#FEE2E2 0%,#FFEDD5 55%,#FEF3C7 100%)",
        }}
      />
      <div className="px-5 pb-5">
        <span
          className="-mt-8 mb-3 w-16 h-16 rounded-full border-4 border-white flex items-center justify-center text-white text-2xl font-bold"
          style={{ background: GRAD }}>
          {user?.name?.[0]?.toUpperCase() || "U"}
        </span>

        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-lg font-bold text-slate-900">
            {user?.name || "Student"}
          </h3>
          <span
            className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${
              STATUS_STYLE[status] || STATUS_STYLE.approved
            }`}>
            {status}
          </span>
        </div>
        <p className="text-xs text-slate-400 truncate">{user?.email}</p>

        <div className="mt-4 flex rounded-2xl bg-slate-50 py-3">
          <Mini label="Tests done" value={stats?.total ?? 0} />
          <Mini label="Best band" value={stats?.bestBand ?? "–"} />
          <Mini label="Avg band" value={stats?.avgBand ?? "–"} />
        </div>
      </div>
    </aside>
  );
}
