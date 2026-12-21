const { Router } = require("express");
const { uploadImage, uploadAudio } = require("../config/cloudinary");
const { adminOnly } = require("../middleware/admin.middleware");
const testManagement = require("../controllers/testManagement.controller");
const series = require("../controllers/series.controller");
const upload = require("../controllers/upload.controller");
const article = require("../controllers/article.controller");
const user = require("../controllers/user.controller");
const review = require("../controllers/review.controller");
const readingPractice = require("../controllers/readingPractice.controller");
const writingAdmin = require("../controllers/writingAdmin.controller");

const router = Router();

// Everything under /api/admin needs an admin account.
router.use(adminOnly);

// Tests
router.get("/tests/:type", testManagement.getTestsByType);
router.post("/tests/:type", testManagement.createTest);
router.put("/tests/:type/:id", testManagement.updateTest);
router.patch("/tests/:type/:id/publish", testManagement.updateTestPublishStatus);
router.delete("/tests/:type/:id", testManagement.deleteTest);
router.get("/test/:type/:id", testManagement.getTestById);

// Test series
router.get("/series", series.getSeries);
router.post("/series", series.createSeries);
router.put("/series/:id", series.updateSeries);
router.delete("/series/:id", series.deleteSeries);

// Uploads (Cloudinary)
router.post("/upload/audio", upload.uploadSingleAudio);
router.post(
  "/upload/audios",
  uploadAudio.array("audios", 5),
  upload.uploadMultipleAudios,
);
router.post("/upload/image", upload.uploadSingleImage);
router.post(
  "/upload/images",
  uploadImage.array("images", 10),
  upload.uploadMultipleImages,
);

// Articles
router.post("/article/:type", article.createArticle);
router.put("/article/:type/:id", article.updateArticle);
router.delete("/article/:type/:id", article.deleteArticle);

// Users
router.get("/users", user.getAllUsers);
// "permissions" must come before "/:status", which would match it first.
router.put("/users/:id/permissions", user.updateUserPermissions);
router.put("/users/:id/:status", user.updateUserStatus);
router.delete("/user/:id", user.deleteUser);

// Writing + full-test submissions: review, mark, email the result
router.get("/submissions", review.listSubmissions);
router.get("/submissions/:id", review.getSubmission);
router.put("/submissions/:id/mark", review.markSubmission);
router.post("/submissions/:id/email", review.emailSubmission);

// Reading practice sets (passage excerpt + questions + explanation)
router.get("/reading-practice", readingPractice.adminList);
router.post("/reading-practice", readingPractice.adminCreate);
router.get("/reading-practice/:id", readingPractice.adminGet);
router.put("/reading-practice/:id", readingPractice.adminUpdate);
router.patch("/reading-practice/:id/status", readingPractice.adminSetStatus);
router.delete("/reading-practice/:id", readingPractice.adminDelete);

// Writing Part 2: types, topics and tests
router.get("/writing-types", writingAdmin.adminListTypes);
router.post("/writing-types", writingAdmin.adminCreateType);
router.put("/writing-types/:id", writingAdmin.adminUpdateType);
router.delete("/writing-types/:id", writingAdmin.adminDeleteType);

router.get("/writing-topics", writingAdmin.adminListTopics);
router.post("/writing-topics", writingAdmin.adminCreateTopic);
router.put("/writing-topics/:id", writingAdmin.adminUpdateTopic);
router.delete("/writing-topics/:id", writingAdmin.adminDeleteTopic);

router.get("/writing-part2", writingAdmin.adminListPart2);
router.post("/writing-part2", writingAdmin.adminCreatePart2);
router.get("/writing-part2/:id", writingAdmin.adminGetPart2);
router.put("/writing-part2/:id", writingAdmin.adminUpdatePart2);
router.patch("/writing-part2/:id/status", writingAdmin.adminSetPart2Status);
router.delete("/writing-part2/:id", writingAdmin.adminDeletePart2);

module.exports = router;
