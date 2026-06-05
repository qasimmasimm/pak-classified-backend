const { Schema, SchemaType, model } = require("mongoose");

const userSchema = new Schema(
  {
    fullname: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
    },
    password: {
      type: String,
      require: true,
    },
    contact: {
      type: Number,
    },
    dateofbirth:{
      type:String
    },
    image: {
      type: String,
    },
    otp: {
      type: String,
    },
    otpExpire: {
      type: Date,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    role:{
      type:String,
      enum:["admin","user"],
      default:"user"
    },
  },
  { timestamps: true },
);

const User = model("User", userSchema);
module.exports = User;
