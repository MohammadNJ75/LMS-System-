const userModel = require("./../../models/user");
const banUserModel = require("./../../models/ban-phone");
const { default: mongoose } = require("mongoose");
const bcrypt = require("bcrypt");

//دریافت لیست کامل کاربران
exports.getAll = async (req, res) => {
  const users = userModel.find({});
  return res.json(users);
};
//بن کردن هر کاربر
exports.banUser = async (req, res) => {
  const mainUser = await userModel.findOne({ _id: req.params.id }).lean();
  const banUserResult = banUserModel.create({ phone: mainUser.phone });
  if (banUserModel) {
    return res.status(200).json({
      message: "User ban Successfully",
    });
  }
  return res.status(500).json({ message: "Server Error!" });
};
//حذف کردن کاربر
exports.deleteUser = async (req, res) => {
  //بررسی درست بودن آی دی که در ریکوست آمده
  const isValidUserID = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!isValidUserID) {
    return res.status(409).json({
      message: "UserId IS NOT VALID",
    });
  }
  //درخواست حذف کاربر از دیتابیس
  const removedUser = await userModel.findByIdAndDelete({ _id: req.params.id });
  //اگر کاربری نبود و آبجکتی برگردونده نشد پس ارور میدهیم
  if (!removedUser) {
    return res.status(404).json({
      message: "There is no User",
    });
  }
  //اگر همه چیز با موفقیت انجام شد و یوزر حذف شد این پیام دهیم
  return res.status(200).json({
    message: "User Removed",
  });
};
//تغییر نقش کاربران
exports.changeRole = async (req, res) => {
  //دریافت آی دی کاربر از بادی و احراز آی دی
  const { id } = req.body;
  const isValidUserID = mongoose.Types.ObjectId.isValid(id);
  if (!isValidUserID) {
    return res.status(409).json({
      message: "UserId IS NOT VALID",
    });
  }
  //پیدا کردن کاربر از دیتابیس
  const user = await userModel.findOne({ _id: id });
  //تعریف متغیر نقش جدید
  let newRole = user.role === "ADMIN" ? "USER" : "ADMIN";
  //آپدیت یوزر جدید
  const updatedUser = await userModel.findByIdAndUpdate(
    { _id: id },
    {
      role: newRole,
    },
  );
  if (updatedUser) {
    return res.json({
      message: "User role changed",
    });
  }
};
//تغییر اطلاعات هر کاربر توسط خودش
exports.updateUser = async (req, res) => {
  //دریافت اطلاعات کاربر از بادی
  const { name, username, email, password, phone } = req.body;
  //هش کردن پسورد جدید
  const hashedPassword = await bcrypt.hash(password, 12);
  //آپدیت کردن کاربر در دیتابیس
  const user = await userModel
    .findByIdAndUpdate(
      {
        _id: req.user._id, //دریافت آِی دی کاربر از توکنی که دارد با استفاده از میدلور که نوشتیم
      },
      {
        name,
        username,
        email,
        password: hashedPassword,
        phone,
      },
    )
    .select("-password") //حذف کردن فیلد رمز از اطلاعاتی که به سمت کلاینت میفرستیم
    .lean();

  return res.json(userObject);
};
