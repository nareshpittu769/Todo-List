import asyncHandler from "express-async-handler";
import List from "../../models/listModel.js";
import Task from "../../models/taskModel.js";

export const createList = asyncHandler(async (req, res) => {
  const { title, description, order } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const lastTask = await List.findOne().sort({ order: -1 });

  const nextOrder = lastTask ? lastTask.order + 1 : 0;

  const list = await List.create({
    userId: req.user.id,
    title: title,
    description,
    order: nextOrder,
  });

  res.status(201).json({
    success: true,
    message: "List created successfully",
  });
});

export const getLists = asyncHandler(async (req, res) => {
  const { archived = false } = req.query;

  const lists = await List.find({
    userId: req.user.id,
  }).sort({
    order: 1,
  });

  if (lists.length === 0) {
    return res.status(200).json({
      success: true,
      message: "No lists found",
    });
  }

  const AllLists = await List.aggregate([
    {
      $lookup: {
        from: "Task",
        localField: "_id",
        foreignField: "listId",
        as: "tasks",
      },
    },
    {
      $addFields: {
        total: {
          $size: "$tasks",
        },
        done: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "t",
              cond: { $eq: ["$$t.completed", true] },
            },
          },
        },
      },
    },
    {
      $addFields: {
        pending: {
          $subtract: ["$total", "$done"],
        },
      },
    },
  ]);

  res.json(AllLists);
});

export const getListById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const list = await List.findOne({
    _id: id,
    userId: req.user.id, // this is for safty
  });

  if (!list) {
    return res.status(400).json({
      success: false,
      message: "List not found",
    });
  }

  res.status(200).json(list);
});
