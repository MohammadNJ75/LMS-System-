const userModel = require("./../../models/user");
const banUserModel = require("./../../models/ban-phone");
const registerValidator = require("./../../validators/register");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
exports.register = async (req, res) => {
  //اعتبار سنجی ورودی
  const validationResult = registerValidator(req.body);
  if (validationResult !== true) {
    return res.status(422).json(validationResult);
  }
  //دریافت و آبچکت دستراکچرین اطلاعات از بادی
  const { username, name, email, password, phone } = req.body;
  //پیدا کردن اینکه این کاربر قبلا در دیتابیس موجود هستش یا خیر
  const isUserExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });
  //شرط اگر کاربر وجود داشته باشد
  if (isUserExists) {
    return res.status(409).json({ message: "username or email is duplicated" });
  }
  //شرط که اگر کاربر بن شده باشد نباید اجازه صبت نام داشته باشد
  const isUserBan = await banUserModel.find({ phone });
  if (isUserBan.length) {
    return res.status(409).json({
      message: "This phone number banned!!",
    });
  }
  //پیدا کردن تعداد کاربران برای بررسی اینکه یوز اول باید ادمین باشد
  const countOfUsers = await userModel.count();
  //هش کردن پسورد کاربر ثبت نامی
  const hashedPassword = await bcrypt.hash(password, 12);
  //ایجاد کاربر جدید در دیتابیس
  const user = await userModel.create({
    username,
    email,
    name,
    phone,
    password: hashedPassword,
    role: countOfUsers > 0 ? "USER" : "ADMIN",
  });
  //ساخت یک آبجکت از کاربر ساخته شده و سپس حذف کردن فیلد رمز هش شده برای جلوگیری از ارسال به سمت کلاینت
  const userObject = user.toObject();
  //تابع ریفلکت برای حذف یک پراپرتی از آبجکت
  Reflect.deleteProperty(userObject, "password");
  //ساخت توکن احراز هویت با استفاده از پیلود آی دی کاربر
  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "30 day",
  });
  res.status(201).json({ userObject, accessToken });
};
exports.login = async (req, res) => {
  //دریافت اطلاعات از سمت بادی
  //آیدینتیفایر به معنای این است که کاربر یا با ایمیل یا یوزرنیم وارد میشود
  const { identifier, password } = req.body;
  //پیدا کردن کاربر در دیتابیس با شرط اینکه ایمیل یا یوزرنیم
  const user = await userModel.findOne({
    $or: [{ email: identifier }, { username: identifier }],
  });
  //اگر کاربر وجود نداشت
  if (!user) {
    return res
      .status(401)
      .json({ message: "There is no user with this email or username" });
  }
  //بررسی رمز عبور کاربر که وارد کرده است
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Username or Password is Not Valid",
    });
  }
  //ایجاد توکن برای  کاربر لاگین کرده
  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "30 day",
  });

  return res.json({ accessToken });
};

exports.getMe = async (req, res) => {};
