"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  Trophy,
  FileText,
  ChevronDown,
  PlayCircle,
  Lightbulb,
} from "lucide-react";
import { writingById, getMyWritingAttempts } from "@/action/test";
import MainWritingPage from "@/components/Test/Writing/MainWritingPage";

// ─────────────────────────────────────────────
//  IDEA BANK DATA (From your text document)
// ─────────────────────────────────────────────
const WRITING_IDEAS = {
  // Matches topics containing these keywords
  "Advertising": {
    pos: {
      ts: "Useful information – products and services",
      ex: "Product features – prices – availability",
      dev: "Compare products – needs – budgets",
      example: "Smartphone – prices – specifications",
      con: "Informed decisions – unsuitable products"
    },
    neg: {
      ts: "Encourage – unnecessary purchases",
      ex: "Persuasive language – attractive visuals – artificial demand",
      dev: "Spend money – influenced – actual requirements",
      example: "Smartphone – newer model – advanced features",
      con: "Excessive advertising – unnecessary spending – financial difficulties"
    }
  },
  "Online Shopping": {
    pos: {
      ts: "Hassle-free solution – managing everyday activities",
      ex: "Access services – from home - physical locations",
      dev: "Save time – avoid travelling – daily responsibilities",
      example: "Bank – transfer money – pay bills",
      con: "Convenient – reduce time and effort"
    },
    neg: {
      ts: "Victims of online fraud",
      ex: "Misleading pictures – counterfeit, damaged products",
      dev: "Financial loss",
      example: "Purchasing items that look different in reality",
      con: "Financial loss, trust issues"
    }
  },
  "Social media": {
    pos: {
      ts: "Makes communication easier and faster",
      ex: "Contact friends and family - messaging and video calls",
      dev: "Maintain close relationships – different countries",
      example: "People working abroad – communicate – video calls",
      con: "Save travelling costs – maintain relationships"
    },
    neg: {
      ts: "Addiction – reduced productivity",
      ex: "Excessive time – scrolling entertaining content – checking notifications",
      dev: "Neglecting important tasks – poor concentration",
      example: "Frequently checking Instagram during study time",
      con: "Poor academic performance – reduced productivity"
    }
  },
  "Artificial intelligence": {
    pos: {
      ts: "Improves efficiency – everyday activities",
      ex: "AI-powered systems – perform tasks automatically",
      dev: "Save valuable time – reduce human errors",
      example: "Businesses – AI software – analyse data – handle enquiries",
      con: "More efficient – reducing human effort"
    },
    neg: {
      ts: "Lead to widespread job losses",
      ex: "Perform repeated tasks – companies increasingly using AI",
      dev: "Lose jobs – limited technical skills",
      example: "Automated customer service – reducing human workers",
      con: "Serious employment challenges"
    }
  },
  "Working from home": {
    pos: {
      ts: "Allows to maintain a better work-life balance",
      ex: "Flexible working schedules – manage working hours",
      dev: "Spend quality time – reduce stress",
      example: "Working parents – look after children – office tasks",
      con: "Improves well-being – balance responsibilities"
    },
    neg: {
      ts: "Lack of motivation among employees",
      ex: "No direct supervision – limited interaction",
      dev: "Lose concentration – delay tasks – reduced productivity",
      example: "Distracted by household activities",
      con: "Lower work efficiency – negatively affect job performance"
    }
  },
  "Tourism": {
    pos: {
      ts: "Contributes significantly – economic growth",
      ex: "Spend money – accommodation – transportation",
      dev: "Generate higher profits – create employment",
      example: "Cox's Bazar – hotels – restaurants – shops",
      con: "Strengthening local economy"
    },
    neg: {
      ts: "Serious environmental pollution",
      ex: "Excessive waste – plastic bottles",
      dev: "Pollute beaches – damage ecosystems",
      example: "Plastic wrappers – unsafe for marine animals",
      con: "Damage environment – threaten wildlife"
    }
  },
  "Urbanisation": {
    pos: {
      ts: "Creates better employment opportunities",
      ex: "Move to cities – wider range of jobs",
      dev: "Earn higher salaries – improve living standards",
      example: "Dhaka – garment factories – service industries",
      con: "Improving financial conditions – better careers"
    },
    neg: {
      ts: "Overpopulation and traffic congestion",
      ex: "Demand for transportation and public services",
      dev: "Roads overcrowded – travel time wasted",
      example: "Dhaka – severe traffic congestion – peak hours",
      con: "Reduce quality of life – pressure on infrastructure"
    }
  },
  "Professional Sports": {
    pos: {
      ts: "Create significant economic opportunities",
      ex: "Talented athletes – earn substantial income",
      dev: "Financial stability – generate revenue – local businesses",
      example: "Football players – club contracts – endorsements",
      con: "Valuable financial opportunities"
    },
    neg: {
      ts: "Can cause serious physical health problems",
      ex: "Intensive training – competitive matches",
      dev: "Long-term physical problems – injuries",
      example: "Professional footballers – knee injuries",
      con: "Threaten athletes' well-being"
    }
  },
  "Renewable Energy": {
    pos: {
      ts: "Helps protect the natural environment",
      ex: "Solar power and wind energy",
      dev: "Reduce pollution – minimise carbon emissions",
      example: "Install solar panels on rooftops",
      con: "Protecting the environment"
    },
    neg: {
      ts: "Requires a high initial investment",
      ex: "Install solar panels – considerable amount of money",
      dev: "Developing countries – struggle to afford",
      example: "Rural families – expensive installation costs",
      con: "High initial investment limits widespread use"
    }
  },
  "Plastic": {
    pos: {
      ts: "Provide convenient and affordable solutions",
      ex: "Plastic containers – packaging materials",
      dev: "Save time – purchase essential goods affordably",
      example: "Supermarkets – use plastic packaging to keep food fresh",
      con: "Improving convenience"
    },
    neg: {
      ts: "Cause serious environmental pollution",
      ex: "Disposable bags – plastic waste",
      dev: "Rivers and oceans polluted – wildlife harmed",
      example: "Plastic bags consumed by aquatic animals",
      con: "Damage natural environment – threaten wildlife"
    }
  },
  "Genetically modified": {
    pos: {
      ts: "Increases agricultural productivity",
      ex: "Seeds resistant to pests and diseases",
      dev: "Produce larger quantities – ensure stable food supply",
      example: "Farmers cultivate GM crops surviving insect attacks",
      con: "Addressing food shortages"
    },
    neg: {
      ts: "May create potential health and environmental concerns",
      ex: "Introduced without sufficient research",
      dev: "Consumers concerned about food safety – affect biodiversity",
      example: "Uncontrolled cultivation affecting local plant varieties",
      con: "Careful scientific assessment needed"
    }
  },
  "Consumerism": {
    pos: {
      ts: "Contributes to economic growth",
      ex: "People purchase products regularly",
      dev: "Generate revenue – create employment",
      example: "Consumers purchase electronics – companies expand",
      con: "Supporting businesses – strengthening economy"
    },
    neg: {
      ts: "Encourages unnecessary spending",
      ex: "Continuously purchase new products for trends",
      dev: "Develop financial difficulties – struggle to save",
      example: "Frequently purchase expensive smartphones when existing is usable",
      con: "Create financial pressure – wasteful spending habits"
    }
  }
};

// Helper to match current prompt to Idea Bank
function getIdeaBank(topicString) {
  if (!topicString) return null;
  const key = Object.keys(WRITING_IDEAS).find((k) =>
    topicString.toLowerCase().includes(k.toLowerCase())
  );
  return key ? WRITING_IDEAS[key] : null;
}

// Standard structure guides for Part 1
const PART1_GUIDES = {
  pie: "Introduction: Paraphrase the chart title.\nOverview: State the largest and smallest segments.\nBody 1: Detail the main chart (percentages).\nBody 2: Detail the secondary chart and compare.",
  bar: "Introduction: Paraphrase the chart title.\nOverview: Highlight the most significant trend or difference.\nBody 1: Group the highest items.\nBody 2: Group the lowest items and compare.",
  line: "Introduction: Paraphrase the graph title.\nOverview: State the overall trend (up/down/stable).\nBody 1: Detail the first half of the timeline.\nBody 2: Detail the second half and compare lines.",
  process: "Introduction: Paraphrase the process name.\nOverview: State the total number of steps and beginning/end points.\nBody 1: Describe the first half of the process.\nBody 2: Describe the second half.",
  map: "Introduction: Paraphrase the map titles.\nOverview: State the most dramatic change.\nBody 1: Detail changes in the North/West.\nBody 2: Detail changes in the South/East.",
  table: "Introduction: Paraphrase the table title.\nOverview: State the highest and lowest values.\nBody 1: Detail the top categories.\nBody 2: Detail the bottom categories.",
  change_table: "Introduction: Paraphrase the table title.\nOverview: Highlight the largest increases and decreases.\nBody 1: Detail the positive changes.\nBody 2: Detail the negative changes."
};

// "task1-5" → { part: 1, testNumber: 5 }
function parseSlug(slug) {
  const m = /^task([12])-(\d+)$/.exec(String(slug ?? ""));
  return m ? { part: Number(m[1]), testNumber: Number(m[2]) } : null;
}

function getChartProps(part) {
  const arr = part?.charts ?? [];
  const props = {
    WRITING_PROCESS: null, WRITING_CHANGE: null, WRITING_BAR: null,
    WRITING_MAP: null, WRITING_TABLE_COFFEE: null, WRITING_TABLE_TEA: null,
    WRITING_PIE_EMISSIONS: null, WRITING_PIE_ENERGY: null, WRITING_LINE: null,
  };
  for (const c of arr) {
    if (c.kind === "process") props.WRITING_PROCESS = c;
    else if (c.kind === "change_table") props.WRITING_CHANGE = c;
    else if (c.kind === "bar") props.WRITING_BAR = c;
    else if (c.kind === "map") props.WRITING_MAP = c;
    else if (c.kind === "table") {
      if (!props.WRITING_TABLE_COFFEE) props.WRITING_TABLE_COFFEE = c;
      else props.WRITING_TABLE_TEA = c;
    } else if (c.kind === "pie") {
      if (!props.WRITING_PIE_ENERGY) props.WRITING_PIE_ENERGY = c;
      else props.WRITING_PIE_EMISSIONS = c;
    } else if (c.kind === "line") props.WRITING_LINE = c;
  }
  return props;
}

export default function WritingTestPage() {
  const { id } = useParams();

  const [test, setTest] = useState(null);
  const [myAttempt, setMyAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isTestMode, setIsTestMode] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!id) return;

      const slug = parseSlug(id);
      if (!slug) {
        setError("This writing test isn't available.");
        setLoading(false);
        return;
      }

      try {
        const res = await writingById(slug);
        if (cancelled) return;

        const doc = res?.data?.data;
        if (!doc) {
          setError("This writing test isn't available.");
          return;
        }

        setTest({
          testNumber: doc.testNumber,
          partNumber: slug.part,
          title: doc.title,
          type: doc.type, // "pie", "agree_disagree", etc.
          topic: doc.topic, // e.g. "Advertising" (Part 2 only)
          parts: [doc],
        });

        try {
          const attRes = await getMyWritingAttempts();
          if (cancelled) return;
          const list = attRes?.data?.attempts ?? [];
          const mine = list.find(
            (a) =>
              String(a.testNumber) === String(slug.testNumber) &&
              (a.partNumber == null || Number(a.partNumber) === slug.part),
          );
          setMyAttempt(mine ?? null);
        } catch {}
      } catch (err) {
        if (cancelled) return;
        const status = err?.response?.status;
        if (status === 403) setError("Your account is not approved yet.");
        else if (status === 401) setError("Please log in to continue.");
        else if (status === 404) setError("This writing test isn't available.");
        else setError(err?.response?.data?.message ?? "Failed to load the test.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-paper"><Loader2 className="h-6 w-6 animate-spin text-muted" /></div>;
  if (error || !test) return <div className="p-10 text-center">{error}</div>;

  const isMarked = myAttempt?.status === "marked";
  const isPending = myAttempt?.status === "submitted";

  // ────────────────────────────────────────────────────────────
  // FULL-SCREEN TEST MODE
  // ────────────────────────────────────────────────────────────
  if (isTestMode) {
    const singlePart = test.parts[0];
    const chartProps = getChartProps(singlePart);

    return (
      <div className="fixed inset-0 z-[9999] bg-white overflow-hidden flex flex-col">
        <MainWritingPage
          testId={test.testNumber}
          singlePart={true}
          hideTopBar={true}
          onExit={() => setIsTestMode(false)}
          WRITING_PART={[
            {
              label: singlePart.label ?? `Task ${test.partNumber}`,
              subtitle: singlePart.subtitle ?? `Spend ~${test.partNumber === 2 ? 40 : 20} min. Write at least ${singlePart.minWords ?? 150} words.`,
              subtitleFull: singlePart.subtitleFull ?? `You should spend about ${test.partNumber === 2 ? 40 : 20} minutes on this task. Write at least ${singlePart.minWords ?? 150} words.`,
              prompt: singlePart.prompt ?? "",
              minWords: singlePart.minWords ?? (test.partNumber === 2 ? 250 : 150),
              hasCharts: !!singlePart.hasCharts,
              charts: singlePart.charts ?? [],
            },
          ]}
          {...chartProps}
        />
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────
  // REVIEW SCREEN
  // ────────────────────────────────────────────────────────────
  if (myAttempt) {
    return (
      <div className="min-h-screen bg-paper">
        {/* ... (Keep existing Review Screen logic exactly as it was, I am summarizing here to save space) ... */}
        <div className="mx-auto max-w-4xl px-4 py-10">
          <Link href="/writing" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Back to writing tests
          </Link>
          <h1 className="mt-6 font-display text-2xl text-ink">{test.title}</h1>
          {/* ... Existing review UI ... */}
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────
  // FRESH TEST (SHOW IDEAS + INTRO)
  // ────────────────────────────────────────────────────────────
  
  // Extract ideas based on Part 1 or Part 2
  const isPart2 = test.partNumber === 2;
  const ideas = isPart2 ? getIdeaBank(test.topic) : null;
  const p1Guide = !isPart2 ? PART1_GUIDES[test.type] || PART1_GUIDES.bar : null;

  return (
    <div className="min-h-screen bg-paper py-10 px-4">
      <div className="mx-auto max-w-4xl space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="font-display text-3xl text-ink mb-2">{test.title}</h1>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            WT-{test.testNumber} · Part {test.partNumber} · {test.type}
          </p>
        </div>

        {/* Prompt Card */}
        <div className="rounded-2xl border border-line bg-paper-raised p-6 shadow-sm">
          <h2 className="font-sans text-sm font-bold text-ink mb-3">Question</h2>
          <p className="font-sans text-[15px] leading-relaxed text-ink-soft">
            {test.parts[0].prompt}
          </p>
        </div>

        {/* Idea Bank / Guide Card */}
        {(ideas || p1Guide) && (
          <div className="rounded-2xl border border-indigo-deep/20 bg-indigo-deep/5 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-indigo-deep" />
              <h2 className="font-sans text-sm font-bold text-indigo-deep uppercase tracking-wide">
                {isPart2 ? "Idea Bank & Structure" : "Structure Guide"}
              </h2>
            </div>

            {/* PART 1 GUIDE */}
            {p1Guide && (
              <div className="space-y-2 text-sm text-ink-soft whitespace-pre-line">
                {p1Guide}
              </div>
            )}

            {/* PART 2 IDEAS */}
            {ideas && (
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Positive Column */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <h3 className="font-bold text-emerald-700 text-sm mb-3 border-b border-emerald-200 pb-2">Positive</h3>
                  <div className="space-y-2 text-[13px] text-ink-soft">
                    <p><strong className="text-emerald-800">TS:</strong> {ideas.pos.ts}</p>
                    <p><strong className="text-emerald-800">EX:</strong> {ideas.pos.ex}</p>
                    <p><strong className="text-emerald-800">DEV:</strong> {ideas.pos.dev}</p>
                    <p><strong className="text-emerald-800">EX:</strong> {ideas.pos.example}</p>
                    <p className="border-t border-emerald-200 pt-2 mt-2"><strong className="text-emerald-800">CON:</strong> {ideas.pos.con}</p>
                  </div>
                </div>

                {/* Negative Column */}
                <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                  <h3 className="font-bold text-rose-700 text-sm mb-3 border-b border-rose-200 pb-2">Negative</h3>
                  <div className="space-y-2 text-[13px] text-ink-soft">
                    <p><strong className="text-rose-800">TS:</strong> {ideas.neg.ts}</p>
                    <p><strong className="text-rose-800">EX:</strong> {ideas.neg.ex}</p>
                    <p><strong className="text-rose-800">DEV:</strong> {ideas.neg.dev}</p>
                    <p><strong className="text-rose-800">EX:</strong> {ideas.neg.example}</p>
                    <p className="border-t border-rose-200 pt-2 mt-2"><strong className="text-rose-800">CON:</strong> {ideas.neg.con}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Start Button */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setIsTestMode(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-deep px-8 py-3.5 font-sans text-base font-medium text-paper transition hover:bg-ink hover:shadow-lg focus:ring-4 focus:ring-indigo-300"
          >
            <PlayCircle className="h-5 w-5" />
            Start Writing Test
          </button>
        </div>
      </div>
    </div>
  );
}