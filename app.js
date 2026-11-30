// app.js
const express = require("express");
const path = require("node:path");
const app = express();
const indexRouter = require("./routes/indexRouter");
const { links } = indexRouter;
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

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Mini Message Board - listening on port ${PORT}!`);
});