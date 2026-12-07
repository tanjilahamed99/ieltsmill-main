const { Router } = require("express");
const auth = require("../controllers/auth.controller");
const attempt = require("../controllers/attempt.controller");
const { protect } = require("../middleware/auth.middleware");
const { requireApproved } = require("../middleware/access.middleware");

const router = Router();

// Public
router.post("/register", auth.register);
router.post("/login", auth.login);
router.post("/forgot-password", auth.forgotPassword);
router.post("/reset-password", auth.resetPassword);


// Signed-in users. Profile also works while pending or rejected, so the
// website can show the right screen.
router.get("/profile", protect, auth.getProfile);
router.post("/change-password", protect, auth.changePassword);
router.get("/totalAttempt/:userId", protect, requireApproved, attempt.getTotalAttempt);

module.exports = router;
