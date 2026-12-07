const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const sendEmail = require("../utils/sendEmail");
const env = require("../config/env");
const { User } = require("../models");
const { isRejected } = require("../config/access");

// Generate JWT (7 days). The payload carries id, email and the device session id.
const generateToken = (payload) => {
  return jwt.sign(payload, env.authSecret, { expiresIn: "7d" });
};

exports.register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res
        .status(400)
        .json({ message: "Email, password, and name required" });
    }

    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({ email, password, name });

    await user.save();
    // remove password from output
    const { password: _, ...userWithoutPass } = user.toObject();

    // No token yet: the account is pending. The student signs in after
    // registering, and the website then shows the waiting screen.
    res.status(201).json({
      user: userWithoutPass,
      message: "Account created. Wait for admin approval.",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email })
      .populate([{ path: "picture", strictPopulate: false }])
      .populate([{ path: "endpoint", strictPopulate: false }]);

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // A rejected account cannot sign in. The website shows a rejected notice.
    if (isRejected(user.status)) {
      return res.status(403).json({
        code: "ACCOUNT_REJECTED",
        message: "Your account request was rejected.",
      });
    }

    // CREATE UNIQUE SESSION ID
    const sessionId = uuidv4();

    // SAVE IT TO DATABASE
    user.activeSessionId = sessionId;

    await user.save();

    // remove password from output
    const { password: _, ...userWithoutPass } = user.toObject();

    res.json({
      user: userWithoutPass,

      token: generateToken({
        id: user._id,
        email: user.email,
        sessionId,
      }),
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate([{ path: "picture", strictPopulate: false }])
      .populate([{ path: "endpoint", strictPopulate: false }]);
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetPasswordOTP = otp;
    user.resetPasswordExpires = Date.now() + 30 * 60 * 1000; // 30 mins
    await user.save();

    // Send email
    await sendEmail(
      user.email,
      "Password Reset OTP",
      `Your OTP for password reset is: ${otp}. It will expire in 10 minutes.`,
    );

    res.json({ message: "OTP sent to email" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, code, password } = req.body;

    const user = await User.findOne({
      email,
      resetPasswordOTP: code,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    user.password = password;
    user.resetPasswordOTP = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    // `password` is the current password, `newPassword` the new one.
    const { newPassword, password } = req.body;

    if (!newPassword || !password) {
      return res.status(400).json({
        message: "Current password and new password are required",
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!(await user.comparePassword(password))) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
