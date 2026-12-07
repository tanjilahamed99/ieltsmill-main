const jwt = require("jsonwebtoken");
const env = require("../config/env");
const { User } = require("../models");

// Requires a valid token that belongs to an admin account.
exports.adminOnly = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, env.authSecret);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Access denied. Admin privileges required" });
    }

    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({
      message: "Not authorized, token failed",
      error: err.message,
    });
  }
};
