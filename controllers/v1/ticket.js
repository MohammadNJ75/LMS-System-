const departmentsModel = require("./../../models/department");
const departmentsSubModel = require("./../../models/department-sub");
const ticketsModel = require("./../../models/ticket");

//ساخت تیکت
exports.create = async (req, res) => {
  const { departmentID, departmentSubID, priority, title, body, course } =
    req.body;

  const ticket = await ticketsModel.create({
    departmentID,
    departmentSubID,
    priority,
    title,
    body,
    course,
    user: req.user._id,
    answer: 0,
    isAnswer: 0,
  });

  const mainTicket = await ticketsModel
    .findOne({ _id: ticket.id })
    .populate("departmentID")
    .populate("departmentSubID")
    .populate("user")
    .lean();

  return res.json(mainTicket);
};
//دریافت تمامی تیکت ها توسط ادمین
exports.getAll = async (req, res) => {
  const tickets = await ticketsModel
    .find({ answer: 0 })
    .populate("departmentID", "title")
    .populate("departmentSubID", "title")
    .populate("user", "name")
    .lean();
  return res.json(tickets);
};
exports.userTickets = async (req, res) => {
  const tickets = (await ticketsModel.find({ user: req.user._id }))
    .sort({ _id: -1 })
    .populate("departmentID", "title")
    .populate("departmentSubID", "title")
    .populate("user", "name")
    .lean();

  return res.json(tickets);
};
//دریافت دپارتمان ها
exports.departments = async (req, res) => {
  const departments = await departmentsModel.find();

  return res.json(departments);
};
//زیرمجموعه های هر دپارتمان
exports.departmentsSubs = async (req, res) => {
  const departmentsSubs = await departmentsSubModel
    .find({
      parent: req.params.id,
    })
    .lean();

  return res.json(departmentsSubs);
};
//پاسخ دادن به هر تیکت
exports.setAnswer = async (req, res) => {
  const { body, ticketID } = req.body;
  const ticket = await ticketsModel.findOne({ _id: ticketID }).lean();

  const answer = await ticketsModel.create({
    title: "Your Answer",
    body,
    parent: ticketID,
    priority: ticket.priority,
    user: req.user._id,
    isAnswer: 1,
    answer: 0,
    departmentID: ticket.departmentID,
    departmentSubID: ticket.departmentSubID,
  });

  await ticketsModel.findByIdAndUpdate(
    { _id: ticketID },
    {
      answer: 1,
    },
  );

  return res.status(201).json(answer);
};
//دریافت تیکت های هر دانشجو توسط خودش
exports.getAnswer = async (req, res) => {
  const { id } = req.params;

  const ticket = await ticketsModel.findOne({ _id: id });

  const answer = await ticketsModel.findOne({ parent: id });

  return res.json({
    ticket,
    answer: answer ? answer : null,
  });
};
