const mongoose = require("mongoose");
const { User } = require("../models");
const { PAGE_KEYS } = require("../config/access");

// Keep only known page keys, once each.
const cleanPermissions = (list) =>
  Array.isArray(list)
    ? [...new Set(list.filter((k) => PAGE_KEYS.includes(k)))]
    : null;

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").lean();

    res.json({
      success: true,
      message: "Users Data",
      users,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    // The old spelling "reject" is accepted and stored as "rejected".
    const status = req.params.status === "reject" ? "rejected" : req.params.status;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID format" });
    }

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const set = { status };

    // Approving can come with the pages to open: { permissions: [...] }.
    if (req.body && req.body.permissions !== undefined) {
      const permissions = cleanPermissions(req.body.permissions);
      if (!permissions) {
        return res
          .status(400)
          .json({ success: false, message: "permissions must be a list" });
      }
      set.permissions = permissions;
    }

    const user = await User.findByIdAndUpdate(
      id,
      { $set: set },
      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User Data updated", user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/admin/users/:id/permissions  body: { permissions: ["reading", ...] }
exports.updateUserPermissions = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID format" });
    }

    const permissions = cleanPermissions(req.body?.permissions);
    if (!permissions) {
      return res
        .status(400)
        .json({ success: false, message: "permissions must be a list" });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { $set: { permissions } },
      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "Access updated", user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid test ID format",
      });
    }

    const findUser = await User.findById(id);

    if (!findUser) {
      return res.status(301).send({
        success: false,
        message: "user not found",
      });
    }

    const user = await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
