const { Router } = require("express");
const areacontroller = require("../controller/area.controller");

const areaRouter = Router();

areaRouter.post("/", areacontroller.Create);
areaRouter.get("/", areacontroller.GetAll);
areaRouter.get("/:id", areacontroller.GetById);

module.exports = areaRouter;