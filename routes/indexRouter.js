// routes/usersRouter.js
const { Router } = require("express");
const dbController = require("../controllers/dbController");
const dbRouter = Router();

dbRouter.get("/", dbController.getAllMessages)
dbRouter.get("/new", dbController.createMessageGet)
dbRouter.post("/new", dbController.createMessagePost)
dbRouter.get("/message/:messageId", dbController.getMessage)

module.exports = dbRouter;