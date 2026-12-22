"use client";
import React from "react";

export const synonyms = [
  {
    no: 1,
    word: "Important",
    s1: "crucial",
    s2: "vital",
    s3: "essential",
    s4: "significant",
  },
  {
    no: 2,
    word: "Increase",
    s1: "rise",
    s2: "grow",
    s3: "escalate",
    s4: "surge",
  },
  {
    no: 3,
    word: "Decrease",
    s1: "decline",
    s2: "reduce",
    s3: "drop",
    s4: "diminish",
  },
  {
    no: 4,
    word: "Problem",
    s1: "issue",
    s2: "challenge",
    s3: "concern",
    s4: "drawback",
  },
  {
    no: 5,
    word: "Solution",
    s1: "remedy",
    s2: "measure",
    s3: "mitigate",
    s4: "approach",
  },
  {
    no: 6,
    word: "Advantage",
    s1: "benefit",
    s2: "merit",
    s3: "strength",
    s4: "positive aspect",
  },
  {
    no: 7,
    word: "Disadvantage",
    s1: "drawback",
    s2: "downside",
    s3: "limitation",
    s4: "negative aspect",
  },
  {
    no: 8,
    word: "Cause",
    s1: "reason",
    s2: "factor",
    s3: "source",
    s4: "trigger",
  },
  {
    no: 9,
    word: "Effect",
    s1: "impact",
    s2: "consequence",
    s3: "outcome",
    s4: "result",
  },
  {
    no: 10,
    word: "Society",
    s1: "community",
    s2: "population",
    s3: "public",
    s4: "general public",
  },
  {
    no: 11,
    word: "People",
    s1: "individuals",
    s2: "citizens",
    s3: "residents",
    s4: "members of society",
  },
  {
    no: 12,
    word: "Government",
    s1: "authorities",
    s2: "the state",
    s3: "policymakers",
    s4: "public sector",
  },
  {
    no: 13,
    word: "Help",
    s1: "assist",
    s2: "support",
    s3: "aid",
    s4: "facilitate",
  },
  {
    no: 14,
    word: "Develop",
    s1: "improve",
    s2: "enhance",
    s3: "advance",
    s4: "expand",
  },
  {
    no: 15,
    word: "Think",
    s1: "believe",
    s2: "argue",
    s3: "claim",
    s4: "maintain",
  },
  {
    no: 16,
    word: "Improve",
    s1: "enhance",
    s2: "boost",
    s3: "upgrade",
    s4: "strengthen",
  },
  {
    no: 17,
    word: "Reduce",
    s1: "minimize",
    s2: "lower",
    s3: "limit",
    s4: "cut down",
  },
  {
    no: 18,
    word: "Important role",
    s1: "key role",
    s2: "vital role",
    s3: "major role",
    s4: "significant role",
  },
  {
    no: 19,
    word: "Use",
    s1: "utilize",
    s2: "employ",
    s3: "apply",
    s4: "make use of",
  },
  {
    no: 20,
    word: "Need",
    s1: "require",
    s2: "demand",
    s3: "necessity",
    s4: "call for",
  },
  {
    no: 21,
    word: "Get",
    s1: "obtain",
    s2: "acquire",
    s3: "gain",
    s4: "receive",
  },
  {
    no: 22,
    word: "Change",
    s1: "alter",
    s2: "modify",
    s3: "transform",
    s4: "shift",
  },
  {
    no: 23,
    word: "Support (noun)",
    s1: "assistance",
    s2: "backing",
    s3: "aid",
    s4: "encouragement",
  },
  {
    no: 24,
    word: "Dangerous",
    s1: "harmful",
    s2: "risky",
    s3: "hazardous",
    s4: "unsafe",
  },
  {
    no: 25,
    word: "Safe",
    s1: "secure",
    s2: "harmless",
    s3: "protected",
    s4: "risk-free",
  },
  {
    no: 26,
    word: "Big",
    s1: "large",
    s2: "major",
    s3: "significant",
    s4: "considerable",
  },
  {
    no: 27,
    word: "Small",
    s1: "minor",
    s2: "limited",
    s3: "slight",
    s4: "minimal",
  },
  {
    no: 28,
    word: "Many",
    s1: "numerous",
    s2: "several",
    s3: "a large number of",
    s4: "plenty of",
  },
  {
    no: 29,
    word: "Few",
    s1: "limited",
    s2: "a small number of",
    s3: "scarce",
    s4: "minimal",
  },
  {
    no: 30,
    word: "Important Issue",
    s1: "major issue",
    s2: "serious problem",
    s3: "key concern",
    s4: "pressing issue",
  },
  {
    no: 31,
    word: "Solve",
    s1: "address",
    s2: "tackle",
    s3: "resolve",
    s4: "deal with",
  },
  {
    no: 32,
    word: "Encourage",
    s1: "promote",
    s2: "motivate",
    s3: "foster",
    s4: "support",
  },
  {
    no: 33,
    word: "Prevent",
    s1: "avoid",
    s2: "stop",
    s3: "restrict",
    s4: "hinder",
  },
  {
    no: 34,
    word: "Allow",
    s1: "permit",
    s2: "enable",
    s3: "let",
    s4: "give opportunity to",
  },
  {
    no: 35,
    word: "Improve",
    s1: "enhance living",
    s2: "raise quality of life",
    s3: "better lifestyle",
    s4: "improve wellbeing",
  },
  {
    no: 36,
    word: "Result in",
    s1: "lead to",
    s2: "cause",
    s3: "bring about",
    s4: "give rise to",
  },
  {
    no: 39,
    word: "Nowadays",
    s1: "these days",
    s2: "currently",
    s3: "at present",
    s4: "in modern times",
  },
  {
    no: 40,
    word: "In my opinion",
    s1: "I believe",
    s2: "I think",
    s3: "from my perspective",
    s4: "in my view",
  },
  {
    no: 41,
    word: "Important factor",
    s1: "key factor",
    s2: "major factor",
    s3: "significant factor",
    s4: "crucial element",
  },
  {
    no: 42,
    word: "Bad",
    s1: "negative",
    s2: "harmful",
    s3: "damaging",
    s4: "undesirable",
  },
  {
    no: 43,
    word: "Good",
    s1: "positive",
    s2: "beneficial",
    s3: "advantageous",
    s4: "favorable",
  },
  {
    no: 44,
    word: "Job",
    s1: "occupation",
    s2: "profession",
    s3: "career",
    s4: "employment",
  },
  {
    no: 45,
    word: "Study",
    s1: "education",
    s2: "learning",
    s3: "academic study",
    s4: "schooling",
  },
  {
    no: 47,
    word: "Environment",
    s1: "natural world",
    s2: "ecosystem",
    s3: "surroundings",
    s4: "environment",
  },
  {
    no: 48,
    word: "Health",
    s1: "wellbeing",
    s2: "physical health",
    s3: "mental health",
    s4: "fitness",
  },
  {
    no: 49,
    word: "Responsibility",
    s1: "duty",
    s2: "obligation",
    s3: "accountability",
    s4: "role",
  },
  {
    no: 50,
    word: "Future",
    s1: "coming years",
    s2: "long term",
    s3: "upcoming period",
    s4: "Long run",
  },
];

const SYN_COLORS = [
  "bg-orange-50 text-orange-700",
  "bg-red-50 text-red-700",
  "bg-amber-50 text-amber-700",
  "bg-rose-50 text-rose-700",
];

export default function SynonymTable({ search }) {
  const filtered = search
    ? synonyms.filter((r) =>
        [r.word, r.s1, r.s2, r.s3, r.s4].some((v) =>
          v.toLowerCase().includes(search.toLowerCase()),
        ),
      )
    : synonyms;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-12">
                No.
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Common Word
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 1
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 2
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 3
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Synonym 4
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {filtered.map((row) => (
              <tr
                key={row.no}
                className="group border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors">
                <td className="px-4 py-3 text-xs text-slate-400 font-mono">
                  {String(row.no).padStart(2, "0")}
                </td>
                <td className="px-5 py-3">
                  <span className="font-semibold text-slate-900 text-[14px] group-hover:text-orange-600 transition-colors">
                    {row.word}
                  </span>
                </td>
                {[row.s1, row.s2, row.s3, row.s4].map((syn, si) => (
                  <td key={si} className="px-5 py-3">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-md text-[13px] font-medium ${SYN_COLORS[si]}`}>
                      {syn}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-slate-400 text-sm">
                  No results for{" "}
                  <span className="font-semibold text-slate-600">
                    &quot;{search}&quot;
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}