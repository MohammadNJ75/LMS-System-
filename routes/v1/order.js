const express = require("express");
const authMiddleware = require("./../../middlewares/auth");
const isAdminMiddleware = require("./../../middlewares/isAdmin");
const orderContorller = require("./../../controllers/v1/order");
const router = express.Router();

router.route("/").get(authMiddleware, orderContorller.getAll);
router.route("/:id").get(authMiddleware, orderContorller.getOne);
module.exports = router;
