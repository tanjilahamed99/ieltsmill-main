const {
  ListeningTest,
  ReadingTest,
  WritingTest,
  FullTest,
} = require("../models");

// Admin routes call the full test type "full-test"; student routes call it "full".
const ADMIN_TEST_MODELS = {
  listening: ListeningTest,
  reading: ReadingTest,
  writing: WritingTest,
  "full-test": FullTest,
};

const TEST_MODELS = {
  listening: ListeningTest,
  reading: ReadingTest,
  writing: WritingTest,
  full: FullTest,
};

const FILL_IN_TYPES = new Set([
  "form_completion",
  "note_completion",
  "sentence_completion",
]);
const MCQ_TYPES = new Set(["mcq_single", "mcq_multiple"]);

function sanitizeQuestion(q) {
  const out = { ...q };

  if (!FILL_IN_TYPES.has(out.type)) {
    delete out.formFields;
  } else {
    if (Array.isArray(out.formFields)) {
      // out.formFields = out.formFields.filter(
      //   (f) => f && (f.label || "").trim() !== "",
      // );
      if (out.formFields.length === 0) {
        out.formFields = [{ questionNumber: out.questionNumber, label: "" }];
      }
    }
  }

  if (!MCQ_TYPES.has(out.type)) {
    delete out.options;
  } else {
    if (Array.isArray(out.options)) {
      out.options = out.options.filter(
        (o) => o && (o.label || "").trim() !== "",
      );
    }
  }

  return out;
}

function sanitizeTestData(body, type) {
  const data = { ...body };

  if (type === "listening" && Array.isArray(data.sections)) {
    data.sections = data.sections.map((section) => ({
      ...section,
      questions: Array.isArray(section.questions)
        ? section.questions.map(sanitizeQuestion)
        : [],
    }));
  }

  if (type === "reading" && Array.isArray(data.passages)) {
    data.passages = data.passages.map((passage) => ({
      ...passage,
      questionGroups: Array.isArray(passage.questionGroups)
        ? passage.questionGroups.map((group) => ({
            ...group,
            questions: Array.isArray(group.questions)
              ? group.questions.map(sanitizeQuestion)
              : [],
          }))
        : [],
    }));
  }

  return data;
}

function stripAnswers(obj) {
  if (!obj) return obj;
  const o = typeof obj.toObject === "function" ? obj.toObject() : { ...obj };
  o.sections?.forEach((s) =>
    s.questions?.forEach((q) => {
      delete q.answer;
    }),
  );
  o.passages?.forEach((p) =>
    p.questionGroups?.forEach((g) =>
      g.questions?.forEach((q) => {
        delete q.answer;
      }),
    ),
  );
  o.tasks?.forEach((t) => {
    delete t.modelAnswer;
  });
  return o;
}

module.exports = { ADMIN_TEST_MODELS, TEST_MODELS, sanitizeTestData, stripAnswers };
