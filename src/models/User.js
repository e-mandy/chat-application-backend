import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      require: true,
      unique: true,
    },
    full_name: {
      type: String,
      require: true,
    },
    password: {
      type: String,
      require: true,
      minlength: 6,
    },
    profile_pic: {
      type: String,
      required: false,
      default: "",
    },
  },
  { timestamps: true }, // added the createdAt and updatedAt
);

const User = mongoose.model("User", userSchema);

export default User;
