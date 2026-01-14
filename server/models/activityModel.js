import mongoose from "mongoose";

const ActivitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // simply we can use populate on this userId field
      required: true,
      index: true,
    },

    action: {
      type: String,
      required: true,
      enum: [
        "LIST_CREATED",
        "LIST_UPDATED",
        "TASK_CREATED",
        "TASK_COMPLETED",
        "TASK_REOPENED",
        "TASK_DELETED",
        "TASK_REOREDERED",
        "PASSWORD_RESET",
        "LIST_REORDERED",
        "PROFILE_UPDATED",
      ],
    },

    entityType: {
      type: String,
      enum: ["task", "list", "profile", "password"],
      required: true,
    },

    metaData: {
      type: Object,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Activity", ActivitySchema);
