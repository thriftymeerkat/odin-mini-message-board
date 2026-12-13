// app.js
const express = require("express");
const path = require("node:path");
const app = express();
const indexRouter = require("./routes/indexRouter");
const links = require("./links/links");
const CustomNotFoundError = require("./errors/CustomNotFoundError");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.use("/", indexRouter);

app.use((req, res, next) => {
  next(new CustomNotFoundError("Page not found!"));
});

// Error-handling middleware goes last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).render("404", {
    links: links,
    title: "Something went wrong!",
    message: err.message,
  });
});

// Railway configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`Express app - listening on port ${PORT}!`);
});