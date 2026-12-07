const { uploadImage, uploadAudio } = require("../config/cloudinary");

exports.uploadSingleAudio = (req, res) => {
  uploadAudio.single("audio")(req, res, async (err) => {
    // Log the actual error, not [object Object]
    if (err) {
      console.error("❌ Multer error details:", {
        message: err.message,
        code: err.code,
        stack: err.stack,
      });
      return res.status(400).json({
        success: false,
        message: err.message,
        code: err.code,
      });
    }

    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No audio file provided",
        });
      }
      res.json({
        success: true,
        url: req.file.path,
        publicId: req.file.filename,
        originalName: req.file.originalname,
        message: "Audio uploaded successfully",
      });
    } catch (error) {
      // Log the actual error object
      console.error("❌ Upload error:", {
        message: error.message,
        stack: error.stack,
        name: error.name,
      });

      res.status(500).json({
        success: false,
        message: error.message || "Failed to upload audio",
        errorType: error.name,
      });
    }
  });
};

exports.uploadMultipleAudios = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No audio files provided",
      });
    }

    const uploadedFiles = req.files.map((file) => ({
      url: file.path,
      publicId: file.filename,
      duration: file.duration || null,
    }));

    res.json({
      success: true,
      files: uploadedFiles,
      count: uploadedFiles.length,
      message: `${uploadedFiles.length} audio files uploaded successfully`,
    });
  } catch (error) {
    console.error("Multiple audios upload error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to upload audio files",
    });
  }
};

exports.uploadSingleImage = (req, res) => {
  uploadImage.single("image")(req, res, async (err) => {
    // Log any multer/Cloudinary errors
    if (err) {
      console.error("❌ Upload error details:", {
        message: err.message,
        name: err.name,
        stack: err.stack,
      });
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }

    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No image file provided",
        });
      }

      if (!req.file.path) {
        return res.status(500).json({
          success: false,
          message: "File uploaded but Cloudinary URL not generated",
          file: req.file,
        });
      }

      res.json({
        success: true,
        url: req.file.path,
        publicId: req.file.filename,
        message: "Image uploaded successfully to Cloudinary",
      });
    } catch (error) {
      console.error("Image upload error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to upload image",
      });
    }
  });
};

exports.uploadMultipleImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No image files provided",
      });
    }

    const uploadedFiles = req.files.map((file) => ({
      url: file.path,
      publicId: file.filename,
    }));

    res.json({
      success: true,
      files: uploadedFiles,
      count: uploadedFiles.length,
      message: `${uploadedFiles.length} images uploaded successfully`,
    });
  } catch (error) {
    console.error("Multiple images upload error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to upload images",
    });
  }
};
