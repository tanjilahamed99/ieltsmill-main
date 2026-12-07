const { Router } = require("express");

const router = Router();

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.use("/auth", require("./auth.routes"));
router.use("/admin", require("./admin.routes"));
router.use("/test", require("./test.routes"));

module.exports = router;
