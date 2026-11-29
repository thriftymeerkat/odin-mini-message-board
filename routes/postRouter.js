const { links } = require("../links.js");
const { Router } = require("express");

const postRouter = Router();

postRouter.get("/", (req, res) => {
  res.render("form", { title: "New Post", links: links })
});

module.exports = postRouter;