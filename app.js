const express = require("express");
const authRouter = require("./routes/v1/auth");
const cors = require("cors");
const path = require("path");
const bodyparser = require("body-parser");
const app = express();
const usersRouter = require("./routes/v1/user");
const categoriesRouter = require("./routes/v1/category");
const coursesRouter = require("./routes/v1/course");
const commentsRouter = require("./routes/v1/comment");
const contactsRouter = require("./routes/v1/contact");
const newsletterRouter = require("./routes/v1/newsletter");
const searchRouter = require("./routes/v1/search");
const notificationRouter = require("./routes/v1/notification");
const offRouter = require("./routes/v1/off");
const articleRouter = require("./routes/v1/article");
const orderRouter = require("./routes/v1/order");
const ticketsRouter = require("./routes/v1/ticket");

app.use(
  "/courses/covers",
  express.static(path.join(__dirname, "public", "courses", "covers")),
);
app.use(cors());
app.use(bodyparser.urlencoded({ extended: false }));
app.use(bodyparser.json());

app.use("/v1/auth", authRouter);
app.use("/v1/users", usersRouter);
app.use("/v1/category", categoriesRouter);
app.use("/v1/courses", coursesRouter);
app.use("/v1/comments", commentsRouter);
app.use("/v1/contacts", contactsRouter);
app.use("/v1/newsletter", newsletterRouter);
app.use("/v1/search", searchRouter);
app.use("/v1/notification", notificationRouter);
app.use("/v1/off", offRouter);
app.use("/v1/article", articleRouter);
app.use("/v1/order", orderRouter);
app.use("/v1/ticket", ticketsRouter);
module.exports = app;
