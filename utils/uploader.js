const path = require("path");
const multer = require("multer");
const crypto = require("crypto");

//تنظیمات مورد نیاز برای آپلود کردن تصاویر با مولتر

module.exports = multer.diskStorage({
  //مقصد ذخیره سازی تصاویر
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "public", "courses", "covers"));
  },
  //اسم تصویر ها چگونه ذخیره شود
  filename: (req, file, cb) => {
    //ساخت یک اسم رندوم
    const fileName = Date.now() + String(Math.random() * 9999);
    //ساخت اسم با استفاده از پکیج هش کردن
    // const hashedFilename = crypto
    //   .createHash("SHA256")
    //   .update(file.originalname)
    //   .digest("hex");
    //ساخت نوع فایل
    const ext = path.extname(file.originalname);

    cb(null, fileName + ext);
  },
});
