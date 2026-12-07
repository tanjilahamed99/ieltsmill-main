const dotenv = require("dotenv");

// Load .env once, here. Every other file reads settings from this module.
dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT) || 6000,
  mongoUri: process.env.MONGO_URI,
  authSecret: process.env.AUTH_SECRET,
  // Comma separated list, e.g. "https://app.example.com,http://localhost:3000".
  // Empty means every origin is allowed (same as before).
  corsOrigins: (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  mailer: {
    username: process.env.MAILER_USERNAME,
    password: process.env.MAILER_PASSWORD,
    from: process.env.MAILER_FROM,
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
};

module.exports = env;
