const {Router}=require("express");
const contactcontroller=require("../controller/mailproider.js");
const contactRouter=Router();

contactRouter.post("/", contactcontroller.Mail);

module.exports = contactRouter;