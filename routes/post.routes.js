const {Router}=require("express");
const postcontroller=require("../controller/post.controller");
const upload=require("../provider/multer")
const postRouter=Router();

postRouter.post("/",upload.single("img"),postcontroller.Create);
postRouter.get("/",upload.single("img"),postcontroller.GetAll);
postRouter.get("/:id",postcontroller.GetById);
postRouter.put("/:id", upload.single("img"), postcontroller.Update);
postRouter.delete("/:id",postcontroller.Delete);

module.exports=postRouter;
