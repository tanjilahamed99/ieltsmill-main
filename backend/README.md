# IELTS-MILL backend

Express 5 + MongoDB (Mongoose). Run with `npm run dev` (needs a `.env`, see `.env.example`).

```
index.js                      entry point (Vercel imports the app; locally it listens)
src/
  app.js                      Express app: middleware, routes, error handling
  config/                     env.js (all settings), db.js, cloudinary.js
  routes/                     index.js mounts /api/auth, /api/admin, /api/test
    auth.routes.js            register, login, password reset, profile
    test.routes.js            student side, all behind `protect`
    admin.routes.js           admin side, all behind `adminOnly`
  controllers/                one file per area, named <area>.controller.js
    auth, user, series, test, testManagement, attempt, article, upload
  services/                   logic shared by controllers (series.service.js)
  middleware/                 auth (protect), admin (adminOnly), error (404 + handler)
  models/                     <Name>.model.js, plus index.js that exports all of them
  utils/                      bandScore.js, sendEmail.js, testHelpers.js
```

Conventions: files are `<name>.<kind>.js`; routes only wire paths to controller
functions; controllers hold the request logic; models never import controllers.
