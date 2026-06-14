const courseModel = require("./../../models/course");
const sessionModel = require("./../../models/session");
const courseUserModel = require("./../../models/course-user");
const categoryModel = require("./../../models/category");
const commentsModel = require("./../../models/comment");
const { default: mongoose } = require("mongoose");
//ایجاد دوره
exports.create = async (req, res) => {
  const {
    name,
    description,
    support,
    href,
    price,
    status,
    discount,
    categoryID,
  } = req.body;

  const course = await courseModel.create({
    name,
    description,
    creator: req.user._id,
    categoryID,
    support,
    price,
    status,
    discount,
    href,
    cover: req.file.filename,
  });

  const mainCourse = await courseModel
    .findById(course._id)
    .populate("creator", "-password");

  return res.json(mainCourse);
};
//ساخت جلسه برای هر دوره
exports.createSession = async (req, res) => {
  const { title, free, time } = req.body;
  const { id } = req.params;

  const session = await sessionModel.create({
    title,
    free,
    time,
    video: req.file.filename,
    course: id,
  });

  return res.status(201).json(session);
};
//دریافت  تمامی جلسات دوره
exports.getAllSessions = async (req, res) => {
  const sessions = await sessionModel.find({}).populate("course").lean();

  return res.json(sessions);
};
//ثبت نام کاربر در یک دوره
exports.register = async (req, res) => {
  const isUserAlreadyRegister = await courseUserModel
    .findOne({
      user: req.user._id,
      course: req.params.id,
    })
    .lean();
  if (isUserAlreadyRegister) {
    res.status(409).json({
      message: "User Already Registered in this course",
    });
  }

  const register = await courseUserModel.create({
    user: req.user._id,
    course: req.params.id,
    price: req.body.price,
  });

  return res.status(201).json({
    message: "you Register the course Successfully ",
  });
};
//دریافت اطلاهات دسته بندی یک دوره
exports.getCoursesByCategory = async (req, res) => {
  const { href } = req.params;
  const category = await categoryModel.find({ href });

  if (category) {
    const categoryCourses = await courseModel.find({
      categoryID: category._id,
    });
    res.json(categoryCourses);
  } else {
    res.json([]);
  }
};
//دریافت اطلاعات یک دوره
exports.getOne = async (req, res) => {
  //دریافت دوره مدنظر از پارامتر
  const { href } = req.params;
  //پیدا کردن دوره مدنظر از دیتابیس و اطلاعات مدرس و دسته بندی دوره را از جدول خودشان
  //دریافت میکنیم
  const course = await courseModel
    .findOne({ href })
    .populate("creator", "-password")
    .populate("categoryID");
  //دریافت جلسات دوره به صورت جداگانه چون رابطه آن ها مجازی است
  const sessions = await sessionModel.find({ course: course._id }).lean();
  //دریافت کامنت های دوره همراه با اطلاعات کامنت کنننده به صورت جدا چون رابطه مجازی است
  const comments = await commentsModel
    .find({ course: course._id, isAccept: 1 })
    .populate("creator", "-password")
    .populate("course")
    .lean();
  //تعداد ثبت نامی این دوره را از مدلی که یجورایی شبیه بخش سفارشات است
  //نشان دهنده ثبت نامی های هر دوره است
  const courseStudentsCount = await courseUserModel
    .find({
      course: course._id,
    })
    .count();
  //بررسی کردن اینکه ایا کاربر به این دوره دسترسی دارد یا خیر
  const isUserRegisterToThisCourse = !!(await courseUserModel.find({
    //!!کاربردش این هست که یک آّبجکت را به صورت بولین مشخص کنیم
    user: req.user._id,
    course: course._id,
  }));

  let allComments = [];
  comments.forEach((comment) => {
    comments.forEach((answercomment) => {
      if (String(comment._id) === String(answercomment.mainCommentID)) {
        allComments.push({
          ...comment,
          course: comment.course.name,
          creator: comment.creator.name,
          answercomment,
        });
      }
    });
  });

  res.json({
    course,
    sessions,
    comments: allComments,
    courseStudentsCount,
    isUserRegisterToThisCourse,
  });
};

//حذف یک ددوره
exports.remove = async (req, res) => {
  const isValidID = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!isValidID) {
    return res.status(409).json({
      message: "Course ID Not Found",
    });
  }
  const deletedCourse = await courseModel.findOneAndDelete({
    _id: req.params.id,
  });

  if (!deletedCourse) {
    return res.status(404).json({
      message: "Course Not Found",
    });
  }
  res.json(deletedCourse);
};
//دریافت دوره های مرتبط با هر دوره
exports.getRelatedCourse = async (req, res) => {
  const { href } = req.params;
  //پیدا کردن دوره مدنظر در دیتابیس
  const course = await courseModel.findOne({ href });
  if (!course) {
    return res.status(404).json({
      message: "Course Not Found",
    });
  }
  //پیدا کردن دوره های که باهم در یک دسته بندی هستند
  let relatedCourses = await courseModel.find({
    categoryID: course.categoryID,
  });
  //فیلتر کردن خود دوره در نتایجی که برگردونده میشه
  relatedCourses = relatedCourses.filter((c) => c.href !== href);
  res.json(relatedCourses);
};
//دوره های محبوب بر اساس تعداد ثبت نامی
exports.popular = async (req, res) => {
  //Codes
  //EXCERSISE
};
//دوره بر اساس وضعیت پیش فروش
exports.presell = async (req, res) => {
  //Codes
  //EXCERSISE
};
//دریافت اطلاعات تمامی دوره ها برای ادمین و دریافت اطلاعات از سایر دیتابیس ها
exports.getAll = async (req, res) => {
  //پیدا کردن دوره
  const courses = await courseModel
    .find({})
    .populate("categoryID")
    .populate("creator")
    .lean()
    .sort({ _id: -1 });
  //پیدا کردن تعداد ثبت نامی ها
  const registers = await courseUserModel.find({}).lean();
  //پیدا کردن تعداد کامنت ها
  const comments = await commentsModel.find({}).lean();
  //ایجاد متغیری به نام دوره ها
  const allCourses = [];
  //حلقه زدن در دوره ها برای اضافه کردن مقادیر جدید به دیتای ارسالی از سایر جداول دیتابیس
  courses.forEach((course) => {
    //مقدار ثابت امتیاز
    let courseTotalScore = 5;
    //پیدا کردن تعداد ثبت نامی های هر دوره
    const courseRegisters = registers.filter(
      (register) => register.course.toString() === course._id.toString(),
    );
    //پیدا کردن کامنت های هر دوره و تعداد آن ها
    const courseComments = comments.filter((comment) => {
      return comment.course.toString() === course._id.toString();
    });
    //حلقه زدن در هر کامنت های دوره برای محاسبه مجموع امتیازات هر ددوره
    courseComments.forEach(
      (comment) => (courseTotalScore += Number(comment.score)),
    );

    allCourses.push({
      ...course,
      categoryID: course.categoryID.title,
      creator: course.creator.name,
      registers: courseRegisters.length, //تعدادثبت نامی ها
      courseAverageScore: Math.floor(
        courseTotalScore / (courseComments.length + 1), //محاسبه میانگین
      ),
    });
  });

  return res.json(allCourses);
};
