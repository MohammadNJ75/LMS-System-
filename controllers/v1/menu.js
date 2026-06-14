const menusModel = require("./../../models/menu");
//دریافت منو توسط کاربران
exports.getAll = async (req, res) => {
  //دریافت همه منوها از دیتابیس
  const menus = await menusModel.find({}).lean();
  //حلقه زدن در منو ها برای دریافت هر ساب منو و ذخیره کردن هر منویی که زیر مجموعه منو دیگری است
  menus.forEach((menu) => {
    //تعریف متغیر ساب منو برای ذخیره کردن ساب منو ها برای هر منو اصلی
    const submenus = [];
    for (let i = 0; i < menus.length; i++) {
      //انتخاب هر منو
      const mainManu = menus[i];
      //نوشتن شرطی که اگر هر منو دارای مقدار پرنت بود و آن برابر با آِی دی همان منو
      // if (String(mainManu.parent) === String(menu._id)) {
      if (mainManu.parent?.equals(menu._id)) {
        //جدا کردن منوی زیر مجموعه از منو های دیگر و اضافه کردن آن به ساب منو
        submenus.push(menus.splice(i, 1)[0]); // trace => support
        //کم کردن آی دی  برای رفتن به سراغ سایر منوها
        i = i - 1;
      }
    }
    menu.submenus = submenus;
  });

  return res.json(menus);
};
//ساخت یک منو
exports.create = async (req, res) => {
  const { title, href, parent } = req.body;

  // Validate

  const menu = await menusModel.create({ title, href, parent });

  return res.status(201).json(menu);
};
//دریافت منو ها توسط ادمین
exports.getAllInPanel = async (req, res) => {
  const menus = await menusModel.find({}).populate("parent").lean();

  return res.json(menus);
};

exports.remove = async (req, res) => {
  /// Codes
};
