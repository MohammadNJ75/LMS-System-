const newsLetterModel = require("./../../models/newsletter");

exports.getAll = async (req, res) => {
  const newsLetters = await newsLetterModel.find({});
  return res.json(newsLetterModel);
};
exports.create = async (req, res) => {
  const { email } = req.body;
  //validation

  const newEmail = newsLetterModel.create({
    email,
  });

  res.json({
    message: "Email Added",
  });
};
