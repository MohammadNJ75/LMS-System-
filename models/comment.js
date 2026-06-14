const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  body: {
    type: String,
    required: true,
  },
  course: {
    type: mongoose.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  creator: {
    type: mongoose.Types.ObjectId,
    ref: "User",
  },
  isAccept: {
    type: Number, //0-1
    default: 0,
    required: true,
  },
  score: {
    type: Number,
    required: true,
    default: 5,
  },
  isAnswer: {
    type: Number, //0(Main Comment)||1(answers)
    required: true,
  },
  mainCommentID: {
    type: mongoose.Types.ObjectId,
    ref: "Comment",
  },
});
const model = mongoose.model("Comment", schema);
module.exports = model;
