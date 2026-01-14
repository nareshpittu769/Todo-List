import asyncHandler from "express-async-handler";
// import Goal from "../../models/goalModel.js";
import mongoose from "mongoose";

export const getGoal = asyncHandler(async (req, res) => {
  const goals = await Goal.find(); // always use "await" because it is asynchronus (DATABASE IS IN ANOTHER CONTINENT)
  res.status(200).json(goals); // BACKEND always sends JSON data to frontend.
});

export const setGoal = asyncHandler(async (req, res) => {
  //  console.log(req.body); "undefined" if not used express.json() middleware
  if (!req.body?.text) {
    res.status(400);

    // --> throw new Error("something went wrong on client");
    // Above throw works only for synchronus operations, here it works because express is synchronous and express error handler middleware will catch it Autometically.
    // BUt For "async - functions" always we use "try-catch" method because the async will return promise so it will take time and throws error
    // so Express app don't know if error occured or not because, "Express only executes synchronusly" so it already executed the statements, promise will take time So express dont know. So to Notify express error Handler
    // we write code in try-catch & Async-Await and use "next(err)" to notify express app because it is promise(it will take some time)

    //OR

    // You can use helper functions/packages like " express-async-handler "
    // This "autometically" catches promise rejections and returns "next(err)" by it self, no need to call next(err) manually.
    throw new Error("something went wrong on client");
  }

  const goal = await Goal.create({
    text: req.body.text,
  });

  res.status(200).json(goal);
});

export const updateGoal = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    // checking the incoming ID format is same as Mongodb ID
    res.status(400);
    throw new Error("Invalid ID format");
  }

  const goal = await Goal.findById(req.params.id);
  // const { text } = req.query;  if data comes like "query params"

  if (!goal) {
    res.status(400);
    throw new Error("Goal not found");
  }

  const updatedGoal = await Goal.findByIdAndUpdate(
    req.params.id,
    {
      text: req.body.text,
    },
    {
      new: true, // returns new updated data from database.
    }
  );

  res.status(200).json({
    success: true,
    Message: `goal update success ${req.params.id}`,
  });
});

export const deleteGoal = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    // checking the incoming ID format is same as Mongodb ID
    res.status(400);
    throw new Error("Invalid ID format");

    // here this error autometically catch by "express-async-handler" and pass it express error handler middleware.
    // See Above for the route handler function we use "async" So it autometically retuns promise. So we must use try-catch & Async-await.
  }

  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    res.status(400);
    throw new Error("Goal not found");
  }

  const deletedGoal = await Goal.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    Message: `goal deleted success ${req.params.id}`,
  });
});
