const { Router } = require("express");
const test = require("../controllers/test.controller");
const series = require("../controllers/series.controller");
const attempt = require("../controllers/attempt.controller");
const article = require("../controllers/article.controller");
const writing = require("../controllers/writing.controller");
const readingPractice = require("../controllers/readingPractice.controller");
const writingAdmin = require("../controllers/writingAdmin.controller");
const { protect } = require("../middleware/auth.middleware");
const {
  requireApproved,
  requireAccess,
} = require("../middleware/access.middleware");

const router = Router();

// Everything under /api/test needs a signed-in, approved student.
// Each route group below also needs its page key (see config/access.js).
router.use(protect, requireApproved);

const fullTest = requireAccess("full-test");
const articleAccess = requireAccess("article");
const writingAccess = requireAccess("writing");
const readingAccess = requireAccess("reading");

// Fixed paths first. The "/:type" routes at the bottom match any single
// word, so they must come last or they would swallow these.
router.get("/series", fullTest, series.getTestSeries);

router.get("/article/:type", articleAccess, article.getArticles);
router.get("/article/:type/:id", articleAccess, article.getArticleById);

// The dashboard lists a student's own attempts, so listing needs no page key.
router.get("/attempts", attempt.getTestAttempts);
// Browser-scored activity: practice sets, articles, writing tasks.
// Only the student's own data, so no page key is needed.
router.post("/attempts/record", attempt.recordAttempt);
router.delete("/attempts/record/:clientId", attempt.deleteRecordedAttempt);
router.post("/attempts/start", fullTest, attempt.startTestAttempt);
router.put("/attempts/:attemptId/save", fullTest, attempt.saveTestAttempt);
router.get(
  "/attempts/:attemptId/result",
  fullTest,
  attempt.getTestAttemptResult,
);
router.post("/attempts/:attemptId/submit", fullTest, attempt.submitTestAttempt);

router.get("/totalAttempt/:userId", attempt.getTotalAttempt);

// router.get("/:type", fullTest, test.getTestsByType);
// router.get("/:type/:id", fullTest, test.getTestById);

// Reading practice sets made in the admin panel
router.get("/reading-practice", readingAccess, readingPractice.listPublished);
router.get("/reading-practice/:id", readingAccess, readingPractice.getPublished);

// "/writing/types" must be declared before "/writing/:part", which would match it.
router.get("/writing/types", writingAdmin.getWritingTypes);
router.get("/writing/:part", writing.getWritingTests);
router.get(
  "/writing/:part/:testNumber",
  writingAccess,
  writing.getWritingTestById,
);

module.exports = router;
