const { Schema, SchemaTypes, model } = require("mongoose");

const postSchema = new Schema(
  {
    name: {
      type: String,
      require: true,
    },
    price: {
      type: String,
      require: true,
    },
    description: {
      type: String,
      require: true,
    },
    features: {
      type: String,
    },
    startson: {
      type: String,
    },
    endson: {
      type: String,
    },
    Category: {
      type: SchemaTypes.ObjectId,
      ref: "Category",
      require: true,
    },
    Area: {
      type: SchemaTypes.ObjectId,
      ref: "Area",
      require: true,
    },
    Type: {
      type: SchemaTypes.ObjectId,
      ref: "Type",
      require: true,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true },
);

const Post = model("Post", postSchema);
module.exports = Post;
