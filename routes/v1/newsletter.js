const express = require("express");
const newsLetterController = require("./../../controllers/v1/newsletter");
const router = express.Router();
const authMiddleware = require("./../../middlewares/auth");
const isAdminMiddleware = require("./../../middlewares/isAdmin");
router
  .route("/")
  .get(authMiddleware, isAdminMiddleware, newsLetterController.getAll)
  .post(newsLetterController.create);

module.exports = router;
