const { isRejected } = require("../config/access");

// Runs after `protect`. Only approved students (and admins) continue.
// The `code` lets the website show the right screen without parsing text.
exports.requireApproved = (req, res, next) => {
  const user = req.user;
  if (user.role === "admin" || user.status === "approved") return next();

  if (isRejected(user.status)) {
    return res.status(403).json({
      code: "ACCOUNT_REJECTED",
      message: "Your account request was rejected.",
    });
  }
  return res.status(403).json({
    code: "ACCOUNT_PENDING",
    message: "Your account is waiting for admin approval.",
  });
};

// Runs after `protect` and `requireApproved`. The student needs this page key.
exports.requireAccess = (key) => (req, res, next) => {
  const user = req.user;
  if (user.role === "admin") return next();
  if ((user.permissions || []).includes(key)) return next();

  return res.status(403).json({
    code: "NO_ACCESS",
    message: "You do not have access to this page. Ask your coach to open it.",
  });
};
