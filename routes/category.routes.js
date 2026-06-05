const { Router } = require("express");
const categorycontroller = require("../controller/category.controller");

const categoryRouter = Router();

categoryRouter.post("/", categorycontroller.Create);
categoryRouter.get("/", categorycontroller.GetAll);
categoryRouter.get("/:id", categorycontroller.GetById);

module.exports = categoryRouter;