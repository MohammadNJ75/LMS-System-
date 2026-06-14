const commentModel = require("./../../models/comment");
const courseModel = require("./../../models/course");
//ساخت یک کامنت توسط کاربران
exports.create = async (req, res) => {
  const { body, courseHref, score } = req.body;

  const course = await courseModel.findOne({ href: courseHref }).lean();

  const comment = await commentModel.create({
    body,
    course: course._id,
    creator: req.user._id,
    score,
    isAnswer: 0,
    isAccept: 0,
  });

  return res.status(201).json(comment);
};
//قبول کردن و رد کردن کامنت توسط ادمین
exports.accept = async (req, res) => {
  const acceptedComment = await commentModel.findByIdAndUpdate(
    {
      _id: req.params.id,
    },
    {
      isAccept: 1,
    },
  );

  if (!acceptedComment) {
    return res.status(404).json({
      message: "Comment Not found ",
    });
  }
  return res.json({
    message: "Comment Accepted",
  });
};
exports.reject = async (req, res) => {
  const rejectedComment = await commentModel.findByIdAndUpdate(
    {
      _id: req.params.id,
    },
    {
      isAccept: 0,
    },
  );

  if (!rejectedComment) {
    return res.status(404).json({
      message: "Comment Not found ",
    });
  }
  return res.json({
    message: "Comment Rejected",
  });
};
//پاسخ دادن یه بک کامنت
exports.answer = async (req, res) => {
  const { body } = req.body;
  const { commentId } = req.params.id;

  const acceptedComment = await commentModel.findByIdAndUpdate(
    {
      _id: commentId,
    },
    {
      isAccept: 1,
    },
  );
  if (!acceptedComment) {
    return res.status(404).json({
      messsage: "Comment Not found",
    });
  }
  const answerComment = await commentModel.create({
    body,
    course: acceptedComment.course,
    creator: req.user._id,
    isAnswer: 1,
    isAccept: 1,
    mainCommentID: commentId,
  });

  return res.json(answerComment);
};
//دریافت کل کامنت ها توسط ادمین
exports.getAll = async (req, res) => {
  const comments = await commentModel
    .find({})
    .populate("course")
    .populate("creator", "-password")
    .lean();

  res.json(comments);
};
