const {Router}=require("express");
const usercontroller=require("../controller/user.controller");
const upload=require("../provider/multer")
const auth=require("../middleware/auth");
const userRouter=Router();

userRouter.post("/signup",upload.single("img"),usercontroller.Signup);
userRouter.post("/verifyotp",usercontroller.VerifyOtp)
userRouter.post("/login",usercontroller.Login);
userRouter.get("/:id",usercontroller.GetById);
userRouter.put("/:id",upload.single("img"), usercontroller.Update);
userRouter.delete("/:id",usercontroller.Delete);

module.exports=userRouter;
