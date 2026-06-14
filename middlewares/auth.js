//Auth Middleware
//میدلوری که برای دریافت توکن احراز هویت از سمت کلاینت و بررسی اعتبار سنجی اون

const jwt = require("jsonwebtoken");
const userModel = require("./../models/user");

module.exports = async (req, res, next) => {
  //دریافت هدری به نام اتورازیشین
  const authHeader = req.header("Authorization")?.split(" ");
  //اگر همچین هدری در درخواست کاربر نباشد یعنی اینکه کاربر وارد نشده و احراز هویت ندارد
  if (authHeader?.length !== 2) {
    return res.status(403).json({
      message: "This route is protected and you cant have access to it !!",
    });
  }
  //درصورت داشتن توکن را جداسازی میکنیم
  const token = authHeader[1];
  //پیدا کردن یوزر و ارسال آن به میدلور بعدی
  try {
    //بررسی  اعتبار سنجی توکن
    const jwtPayload = jwt.verify(token, process.env.JWT_SECRET);
    //پیدا کردن یوزر
    const user = await userModel.findById(jwtPayload.id).lean();
    //حذف فیلد رمز عبور از آبجکت یوزر
    Reflect.deleteProperty(user, "password");
    //اضافه کردن یوزر به ریکوست برای قابل استفاده بودن آن در میدلور های بعدی
    req.user = user;
    //ارسال به میدلور بعدی
    next();
  } catch (error) {
    return res.json(error);
  }
};
