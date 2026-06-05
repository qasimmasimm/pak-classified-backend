const { Router } = require("express");
const typecontroller = require("../controller/type.controller");

const typeRouter = Router();

typeRouter.post("/", typecontroller.Create);
typeRouter.get("/", typecontroller.GetAll);
typeRouter.get("/:id", typecontroller.GetById);

module.exports = typeRouter;