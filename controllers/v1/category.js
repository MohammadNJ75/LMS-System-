const { default: mongoose } = require("mongoose");
const categoryModel = require("./../../models/category");
//ساخت یک دسته بندی جدید
exports.create = async (req, res) => {
  //دریافت اطلاعات از کلاینت در بادی
  const { title, href } = req.body;
  //اعتبارسنجی باید انجام شود
  //ایجاد دسته بندی جدید در دیتابیس
  const category = await categoryModel.create({ title, href });
  return res.status(201).json(category);
};
//دریافت دسته بندی ها دوره ها
exports.getAll = async (req, res) => {
  const categories = await categoryModel.find({});
  return res.json(categories);
};
//حدف هر دسته بندی
exports.remove = async (req, res) => {
  const { id } = req.params;
  const isValidID = mongoose.Types.ObjectId.isValid(id);
  if (!isValidID) {
    return res.status(409).json({
      message: "Id IS NOT VALID",
    });
  }
  const deletedCategory = await categoryModel.findByIdAndDelete({ _id: id });
  return res.json(deletedCategory);
};
//آپدیت کردن هر دسته بندی
exports.update = async (req, res) => {
  //دریافت اطلاعات از بادی
  const { title, href } = req.body;
  //اعتبارسنجی آی دی
  const isValidID = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!isValidID) {
    return res.status(409).json({
      message: "Id IS NOT VALID",
    });
  }
  //اعتبار سنجی انجام شود اطلاعات ورودی از کلاینت
  //آپدیت کردن دسته بندی
  const updatedCategory = await categoryModel.findByIdAndUpdate(
    {
      _id: req.params.id,
    },
    { title, href },
  );
  if (!updatedCategory) {
    return res.status(404).json({
      message: "Category not found",
    });
  }
  return res.json(updatedCategory);
};
