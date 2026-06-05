const Post = require("../modals/post.modal");
const Category = require("../modals/category.modal");
const Type = require("../modals/type.modal");
const Area = require("../modals/area.modal");
const { json } = require("express");

class postcontroller {
  constructor() {}

  async Create(req, res) {
    try {
      const obj = req.body;
      if (
        !obj.name ||
        !obj.price ||
        !obj.description ||
        !obj.Category ||
        !obj.Area ||
        !obj.Type
      ) {
        return res.status(400).json({ message: "All Fields are required" });
      }
      obj.image = req.file ? req.file.path : "";
      const created = await Post.create(obj);
      const createdpost = await Post.findById(created._id).populate(
        "Category Type Area",
      );
      console.log(createdpost);
      return res.status(201).json(createdpost);
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async GetAll(req, res) {
    try {
      const found = await Post.find().populate("Category Type Area");
      return res.status(200).json(found);
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async GetById(req, res) {
    try {
      const id = req.params.id;
      const found = await Post.findById(id).populate("Category Type Area");
      if (!found) {
        return res.status(404).json({ message: "Post not found" });
      }
      return res.status(200).json(found);
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async Update(req, res) {
    try {
      const id = req.params.id;
      const updateData = { ...req.body };
      if (req.file) {
        updateData.image = req.file.path;
      }
      const update = await Post.findByIdAndUpdate(id, updateData, {
        new: true,
      }).populate("Category Type Area");

      if (!update) {
        return res.status(400).json({ message: "cannot update" });
      }
      return res.status(200).json(update);
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: err.message });
    }
  }

  async Delete(req, res) {
  try {
    const id = req.params.id;

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    await Post.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Post deleted successfully",
      id,
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: err.message });
  }
}
}

module.exports=new postcontroller()
