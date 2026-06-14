const Validator = require("fastest-validator");
//استفاده از ولیدیتور برای اعتبار سنجی کاربران
const v = new Validator();
//نوشتن اسکیما برای شکل اصلی اعتبار سنجی
const schema = {
  name: { type: "string", min: 3, max: 255 },
  username: { type: "string", min: 3, max: 100 },
  email: { type: "email", min: 10, max: 100 },
  phone: { type: "string" },
  password: { type: "string", min: 8, max: 24 },
  confirmPassword: { type: "equal", field: "password" },
  $$strict: true, //این به این معناست که فقط همین ورودی های بالا را حق داری دریافت کنی
  //بیشتر از این مقادیر دریافت کردی نباید قبول کنی
};
//ساخت تابعی به نام چک برای کامپایل کردن اعتبار سنجی و ورودی ها
const check = v.compile(schema);

module.exports = check;
