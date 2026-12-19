const { Router } = require("express");
const { uploadImage, uploadAudio } = require("../config/cloudinary");
const { adminOnly } = require("../middleware/admin.middleware");
const testManagement = require("../controllers/testManagement.controller");
const series = require("../controllers/series.controller");
const upload = require("../controllers/upload.controller");
const article = require("../controllers/article.controller");
const user = require("../controllers/user.controller");
const review = require("../controllers/review.controller");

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

module.exports = router;
