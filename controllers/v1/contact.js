const contactModel = require("./../../models/contact");
const nodemailer = require("nodemailer");

exports.getAll = async (req, res) => {
  const contacts = await contactModel.find({});
  res.json(contacts);
};
exports.create = async (req, res) => {
  const { name, email, phone, body } = req.body;

  const contact = await contactModel.create({
    name,
    email,
    phone,
    body,
    answer: 0,
  });

  res.status(201).json(contact);
};
exports.remove = async (req, res) => {
  const deletedContact = await contactModel.findByIdAndDelete({
    _id: req.params.id,
  });
  if (!deletedContact) {
    res.status(404).json({
      message: "Contact not found",
    });
  }
  res.json({
    message: "Contact Deleted",
  });
};
exports.answer = async (req, res) => {
  //:کانفیگ ایمیل برای نام کاربری و رمز عبور
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "test@gmail.com",
      pass: "test1234",
    },
  });
  //تنظیمات ایمیل برای ارسال محتوای پیام و ایمیل
  const mailOptions = {
    from: "test@gmail.com",
    to: req.body.email,
    subject: "پاسخ پیام شما از سمت سبزلرن",
    text: req.body.answer,
  };
  //استفاده از متد ارسال ایمیل
  transporter.sendMail(mailOptions, async (error, info) => {
    //کال بک فانکشن
    if (error) {
      return res.json({
        message: "ERROR",
      });
    } else {
      //اگر ایمیل درست ارسال شد در رکورد تماس ها مقدار این تماس را پاسخ داده تعیین کنیم
      const contact = await contactModel.findByIdAndUpdate(
        {
          email: req.body.email,
        },
        {
          answer: 1,
        },
      );
      return res.json({
        message: "Email Sent",
      });
    }
  });
};
