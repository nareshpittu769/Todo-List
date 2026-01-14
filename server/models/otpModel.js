import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref:'User', // based on this you can use .populate("userId")
    // Always use ref when ObjectId belongs to another collection. 
    index:true
  },
  otp: { 
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: [
      "email_change",
      "password_change",
      "forgot_password",
      "email_verification",
    ], // only these values should be stored inside this type field
  },
  newEmail: {
    type: String,
    default: null, // only used to store for email change because email is not sensitive data
  },
  expiresAt: {
    type: Date,
    required: true,
  },
},{
  timestamps:true
});

export default mongoose.model("Otp", otpSchema);
