const { Router } = require("express");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

const router = Router();

const links = [
  { href: "/", text: "Home" },
  { href: "/new", text: "New" },
];

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

router.get("/", (req, res) => {
    res.render("index", { title: "Message Board", links: links, messages: messages })
});

router.get("/new", (req, res) => {
  res.render("form", { title: "New Post", links: links })
});

router.post("/new", (req, res) => {
  const form = req.body;
  const user = form.user;
  const text = form.message;

  messages.push({ text: text, user: user, added: new Date() });

  res.redirect("/")
})

router.get("/message/:messageId", (req, res, next) => {
  const { messageId } = req.params;
  const message = messages[messageId];

  if (!message) {
    return next(new CustomNotFoundError("Message not found!"))
  }

  res.render("openedMessage", { title: "Message", links: links, message: message })
})

module.exports = router;
module.exports.links = links;