const express = require("express");
const authMiddleware = require("./../../middlewares/auth");
const isAdminMiddleware = require("./../../middlewares/isAdmin");
const coursesController = require("./../../controllers/v1/course");
const multer = require("multer");
const multerStorage = require("./../../utils/uploader");
const router = express.Router();

router
  .route("/")
  .post(
    multer({ storage: multerStorage, limits: { fileSize: 10000000 } }).single(
      "cover",
    ),
    authMiddleware,
    isAdminMiddleware,
    coursesController.create,
  )
  .get(authMiddleware, isAdminMiddleware, coursesController.getAll);

router
  .route("/:id/sessions")
  .post(
    multer({ storage: multerStorage, limits: { fileSize: 10000000 } }).single(
      "video",
    ),
    authMiddleware,
    isAdminMiddleware,
    coursesController.createSession,
  );

router
  .route("/sessions")
  .get(authMiddleware, isAdminMiddleware, coursesController.getAllSessions);

router.route("/:id/register").post(authMiddleware, coursesController.register);

router.route("/category/:href").get(coursesController.getCoursesByCategory);
router.route("/:href").get(authMiddleware, coursesController.getOne);

router
  .route("/:id")
  .delete(authMiddleware, isAdminMiddleware, coursesController.remove);

router.route("/related/:href").get(coursesController.getRelatedCourse);
router.route("/popular").get(coursesController.popular);
router.route("/presell").get(coursesController.presell);
module.exports = router;
