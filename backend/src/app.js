const express = require("express");
const cors = require("cors");
const env = require("./config/env");
const connectDB = require("./config/db");
const routes = require("./routes");
const { notFound, errorHandler } = require("./middleware/error.middleware");

const app = express();

app.use(cors(env.corsOrigins.length ? { origin: env.corsOrigins } : undefined));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.get("/", (req, res) => {
  res.json({ message: "welcome to iltsmill website" });
});

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
