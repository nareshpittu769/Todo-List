import asyncHandler from "express-async-handler";
import Task from "../../models/taskModel.js";
import Notification from "../../models/notificationSchema.js";

export const createTask = asyncHandler(async (req, res) => {
  const { listId, title, priority, dueDate, reminderAt, order } = req.body;

  if (!listId || !title) {
    return res.status(400).json({
      success: false,
      message: "Please fill the mandatory fields",
    });
  }

  const lastTask = await Task.findOne({ listId }).sort({ order: -1 });

  const nextOrder = lastTask ? lastTask.order + 1 : 0;

  const task = await Task.create({
    userId: req.user.id,
    listId,
    title,
    priority,
    order: nextOrder,
    reminderAt,
    dueDate,
  });

  if (reminderAt) {
    await Notification.create({
      userId: req.user.id,
      taskId: task._id,
      scheduledAt: reminderAt,
    });
  }

  res.status(200).json({
    success: true,
    message: "Task created successfully",
  });
});

const getTasks = asyncHandler(async (req, res) => {
  const { listId } = req.body;

  const tasks = await Task.find({
    listId,
    userId: req.user.id,
  }).sort({
    createdAt: 1,
  });

  if (tasks.length === 0) {
    return res.status(400).json({
      success: false,
      message: "No tasks found",
    });
  }

  res.status(200).json(tasks);
});

export const toggleTask = asyncHandler(async (req, res) => {
  const { taskId } = req.params;
  const { completed } = req.body;

  const task = await Task.findOneAndUpdate(
    {
      _id: taskId,
      userId: req.user.id,
    },
    {
      completed,
    },
    { new: true }
  );

  res.status(200).json(task);
});

export const reOrderTasks = asyncHandler(async (req, res) => {
  const updates = req.body; // Array of object that got changed order

  const bulk = updates.map((t) => ({
    // need to return the Mongodb Command for each task to update
    updateOne: {
      filter: { _id: t.taskId, userId: req.user.id },
      update: { order: t.order },
    },
  }));

  await Task.bulkWrite(bulk); // Here on collection we are performing multiple operations(i.e Update)

  res.status(200).json({
    success: true,
    message: "Reordered successfully",
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndUpdate(
    {
      _id: req.params.id,
      userId: req.user.id,
    },
    req.body,
    {
      new: true,
    }
  );

  res.status(200).json({
    success: true,
    task,
  });
});


