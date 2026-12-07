const jwt = require("jsonwebtoken");
const env = require("../config/env");
const { User } = require("../models");

// Requires a valid token that belongs to the user's current device session.
exports.protect = async (req, res, next) => {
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

    // One device at a time: a newer login replaces the stored session id.
    if (user.activeSessionId !== decoded.sessionId) {
      return res
        .status(401)
        .json({ message: "Account already logged in from another device" });
    }

    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};
