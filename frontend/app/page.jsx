"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, PenLine, BookA, Languages, NotebookPen } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRedirectIfLoggedIn } from "@/hooks/useRedirectIfLoggedIn";
import { useAppDispatch, useAppSelector } from "@/features/Store";
import { logout } from "@/features/slice/auth/authSlice";
import { isRejected } from "@/lib/access";
import RejectedModal from "@/components/Shared/RejectedModal";

const INK = "#0F1B33";
const ACCENT = "#E5484D";

// A sample result sheet: the hero shows what students are working towards.
const SAMPLE = [
  { skill: "Listening", band: 7.5 },
  { skill: "Reading", band: 8.0 },
  { skill: "Writing", band: 7.0 },
  { skill: "Speaking", band: 7.5 },
];

const TOOLS = [
  {
    icon: NotebookPen,
    title: "Articles",
    text: "Reading passages and writing prompts added by your coaches, with model answers.",
  },
  {
    icon: BookOpen,
    title: "Reading guide",
    text: "Each question type explained with rules and worked examples.",
  },
  {
    icon: PenLine,
    title: "Writing guide",
    text: "Task 2 structures, topic ideas and sample paragraphs.",
  },
  {
    icon: BookA,
    title: "Vocabulary",
    text: "Searchable word cards you can flip, scan or list.",
  },
  {
    icon: Languages,
    title: "Grammar",
    text: "Short topics with examples you can revise in minutes.",
  },
];

const STEPS = [
  "Create an account with your email.",
  "Your coach approves it and opens the pages you need.",
  "Sign in and start from your dashboard.",
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-serif font-semibold"
        style={{ background: INK }}>
        M
      </span>
      <span className="font-semibold tracking-tight text-[17px]" style={{ color: INK }}>
        IELTS-MILL
      </span>
    </Link>
  );
}

function ResultSheet() {
  const overall = 7.5;
  return (
    <div
      className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 p-6 shadow-[0_24px_60px_-28px_rgba(15,27,51,0.35)] md:rotate-[1.5deg]"
      aria-label="Sample IELTS result">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-slate-500">Sample result</p>
          <p className="font-serif text-xl font-semibold" style={{ color: INK }}>
            Test Report
          </p>
        </div>
        <div className="text-right">
          <p className="font-serif text-5xl font-semibold leading-none" style={{ color: ACCENT }}>
            {overall.toFixed(1)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Overall band</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {SAMPLE.map(({ skill, band }) => (
          <div key={skill}>
            <div className="flex justify-between text-sm">
              <span className="text-slate-700">{skill}</span>
              <span className="font-semibold tabular-nums" style={{ color: INK }}>
                {band.toFixed(1)}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${(band / 9) * 100}%`, background: INK }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-between text-[11px] text-slate-400 tabular-nums">
        {[0, 3, 6, 9].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  // Approved students and admins never see this page: they go to their dashboard.
  // Pending (and rejected) accounts stay here.
  const checking = useRedirectIfLoggedIn();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const signedIn = Boolean(user) && !checking;

  const signOut = () => {
    dispatch(logout());
    router.replace("/login");
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-9 w-9 border-[3px] border-slate-300 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" style={{ color: INK }}>
      {signedIn && isRejected(user) && <RejectedModal onClose={signOut} />}
      {signedIn && user.status === "pending" && (
        <div
          role="status"
          className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3">
            <strong className="font-semibold">Waiting for approval.</strong>{" "}
            Your account is created. Your coach will approve it and open your
            pages; sign in again later to see it.
          </div>
        </div>
      )}
      <header className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-1">
          {signedIn ? (
            <button
              onClick={signOut}
              className="rounded-lg px-4 py-2 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
              style={{ background: INK }}>
              Sign out
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400">
                Sign in
              </Link>
              <Link
                href="/login?mode=register"
                className="rounded-lg px-4 py-2 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                style={{ background: INK }}>
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24 grid md:grid-cols-[1.15fr_1fr] gap-12 md:gap-8 items-center">
          <div>
            <h1 className="font-serif text-[2.4rem] sm:text-[3.1rem] font-semibold leading-[1.1] tracking-tight max-w-[15ch]">
              Know your band before exam day.
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-[46ch] leading-relaxed">
              IELTS preparation from Macron Worldwide Narsingdi. Practise with
              articles, study the guides, and build your vocabulary and grammar
              with your coaches behind you.
            </p>
            {!signedIn && (
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/login?mode=register"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-[15px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                style={{ background: ACCENT }}>
                Create your account
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3 text-[15px] font-medium hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400">
                Sign in
              </Link>
            </div>
            )}
          </div>

          <div className="flex md:justify-end">
            <ResultSheet />
          </div>
        </section>

        {/* What is inside */}
        <section className="border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 grid md:grid-cols-[1fr_1.6fr] gap-10">
            <h2 className="font-serif text-3xl font-semibold leading-tight max-w-[14ch]">
              What is inside your dashboard
            </h2>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {TOOLS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 py-4">
                  <Icon className="w-5 h-5 mt-0.5 shrink-0" style={{ color: ACCENT }} />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-slate-600 text-[15px] mt-0.5">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How to join: a real sequence */}
        <section style={{ background: INK }} className="text-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
            <h2 className="font-serif text-3xl font-semibold">How to join</h2>
            <ol className="mt-8 grid md:grid-cols-3 gap-8">
              {STEPS.map((text, i) => (
                <li key={text} className="flex gap-4">
                  <span className="font-serif text-3xl leading-none text-white/40">
                    {i + 1}
                  </span>
                  <p className="text-white/90 leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
            {!signedIn && (
            <Link
              href="/login?mode=register"
              className="mt-10 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ color: INK }}>
              Create your account
              <ArrowRight className="w-4 h-4" />
            </Link>
            )}
          </div>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
        <Logo />
        <p>© {new Date().getFullYear()} IELTS-MILL, Macron Worldwide Narsingdi</p>
      </footer>
    </div>
  );
}
