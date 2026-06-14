const coursesModel = require("./../../models/course");
const offModel = require("./../../models/offs");

exports.getAll = async (req, res) => {
  //دریافت اطلاعات تمام کدتخفیف ها به همراه فقط اسم و لینک دوره و سازنده دوره و نامش
  const offs = await offModel
    .find({}, "-__v")
    .populate("course", "name href")
    .populate("creator", "name");

  return res.json(offs);
};
exports.create = async (req, res) => {
  const { code, percent, course, max } = req.body;

  const off = await offModel.create({
    code,
    percent,
    course,
    max,
    uses: 0,
    creator: req.user._id,
  });

  return res.status(201).json(off);
};
exports.setOnAll = async (req, res) => {
  const { discount } = req.body;
  const coursesDiscount = await coursesModel.updateMany({ discount });

  return res.json({ messsage: "Discount set Successfilly!!" });
};
exports.getOne = async (req, res) => {
  const { code } = req.params.code;
  const { course } = req.body;
  //صلاحیت سنجی آی دی کورس
  if (!mongoose.Types.ObjectId.isValid(course)) {
    return res.json({ message: "CourseID is not valid" });
  }
  //پیدا کردن کد تخفیف مدنظر در دیتابیس
  const off = await offModel.findOne({ code, course });
  //اگر کد تخفیف نبود
  if (!off) {
    return res.status(404).json({
      message: "There is no code like this!!",
    });
  }
  //اگر کد تخفیف به نهایت استفاده خودش رسیده باشه و منقضی بشه
  else if (off.max === off.uses) {
    return res.status(409).json({
      message: "This code already used",
    });
  } else {
    //اگر هیچ مشکلی پیش نیاید میتوانیم یک عدد به تعداد استفاده  ها اضافه کنیم
    await offModel.findByIdAndUpdate(
      { code, course },
      {
        uses: off.uses + 1,
      },
    );
    return res.json(off);
  }
};
exports.remove = async (req, res) => {
  const { id } = req.params.id;

  const deletedOff = await offModel.delete({ _id: id });

  return res.json({
    message: "OFF has been Deleted",
  });
};
