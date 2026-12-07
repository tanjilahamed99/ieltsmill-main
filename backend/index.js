// Entry point. Vercel imports the exported app; locally it also listens.
const env = require("./src/config/env");
const app = require("./src/app");

if (!env.isProduction) {
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}

module.exports = app;
