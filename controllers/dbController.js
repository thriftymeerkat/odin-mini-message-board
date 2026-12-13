const links = require("../links/links");
const { Router } = require("express");
const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

const validateMessage = [
  body("username").trim()
    .isLength({ min: 1, max: 64 }).withMessage(`Username must be between 1 and 64 characters.`),
  body("message").trim()
    .isLength({ min: 1, max: 280 }).withMessage(`Message must be between 1 and 280 characters.`),
];

async function getAllMessages(req, res) {
    const messages = await db.getAllMessages();
    res.render("index", {
        title: "Message Board",
        links: links,
        messages: messages,
    })
}

async function createMessageGet(req, res) {
    res.render("form", { title: "New Post", links: links, errors: [] })
}

const createMessagePost = [
    validateMessage,
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).render("form", {
                title: "New Post",
                links: links,
                errors: errors.array(),
            });
        }
        const { username, message } = matchedData(req);

        await db.insertMessage(username, message);

        res.redirect("/");
    }
]

async function getMessage(req, res, next) {
    const { messageId } = req.params;
    const message = await db.getMessage(messageId);

    if (!message) {
        return next(new CustomNotFoundError("Message not found!"))
    }

    res.render("openedMessage", { title: "Message", links: links, message: message })
}

module.exports = {
  getAllMessages,
  createMessageGet,
  createMessagePost,
  getMessage
};