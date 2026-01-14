import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "please add username"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "please add email"],
      unique: true,
      lowercase: true,
      index: true,
    },
    password: {
      type: String,
      required: [true, "please provide password"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    timeZone: {
      type: String,
      default: "Asia/Kolkata",
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    notificationPreferences: {
      email: {
        type: Boolean,
        default: true,
      },
      reminderBeforeMinutes: {
        type: Number,
        default: 30,
      },
    },
    accountabilityPartnerEmail: {
      type: String,
      default: "",
    },
    passwordHistory: [
      {
        password: String,
        changedAt: Date,
      },
    ], // array of objects.
  },
  {
    timestamps: true,
  }
);

// genarate hashed password before saveing document
// here this referes to the document that is being saved
// Schema(structure) --> Model(User-toolbox to create/find user document in DB) --> Document(actual record documrnt instance (this document inherit all methods from prototype))
//
// User Schema
//   |    compiles -> mongoose.model("User",userSchema)
// User Model(User)
//   |
//   | create / find --> returns documents
// User Document (instance)
//   |
//   |
//   | inherits from:
//   | - document prototype all methods &
//   | - Custom methods from schema.methods
//   |
//   comparePassword() is available here

// this runs before saving the document in DB, and this hash the password before saving in db if it is not hashed.
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

  next();
});

// Adding custom method to Model, to compare passwords it will return Boolean value(true/false)
// This method is added to every userModelInstance. So here this method can be used to match user stored password.
userSchema.methods.matchPassword = async function (enteredpassword) {
  return await bcrypt.compare(enteredpassword, this.password);
};

export default mongoose.model("User", userSchema);
// Model user collection --> Autometically becomes users (plural) in DataBase
