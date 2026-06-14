const notificationModel = require("./../../models/notification");
//ساخت نوتیفکیشن توسط مدیر سایت
exports.create = async (req, res) => {
  const { message, admin } = req.body;
  //validate
  const notification = await notificationModel.create({
    message,
    admin,
  });

  return res.status(201).json(notification);
};
//دریافت نوتیفیکشن هر کاربر
exports.get = async (req, res) => {
  const { _id } = req.user;

  const adminNotifications = await notificationModel.find({
    admin: _id,
  });

  return res.json(adminNotifications);
};
//دیدده شدن هر نوتیفیکیشن
exports.seen = async (req, res) => {
  const { id } = req.params.id;
  //validate ID
  const notification = await notificationModel.findByIdAndUpdate(
    { _id: id },
    {
      seen: 1,
    },
  );

  res.json(notification);
};
//دریافت تمامی نوتیفکیشن های
exports.getAll = async (req, res) => {
  const notifications = await notificationModel.find({});
  res.json(notifications);
};
exports.remove = async (req, res) => {};
