const express=require("express");
require("dotenv").config();
const {connect}=require("mongoose");
const path=require("path");
const morgan=require("morgan");
const cors=require("cors")


const contactRouter=require("./routes/contact.routes")
const userRouter=require("./routes/user.routes")
const categoryRouter=require("./routes/category.routes")
const typeRouter=require("./routes/type.routes")
const areaRouter=require("./routes/area.routes");
const postRouter = require("./routes/post.routes");




const app = express();



app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use("/upload",express.static("upload"))




app.use("/api/contact", contactRouter);
app.use("/auth",userRouter)
app.use("/category",categoryRouter)
app.use("/type",typeRouter)
app.use("/area",areaRouter)
app.use("/post",postRouter)


app.listen(8080, () => {
    connect("mongodb://localhost:27017/pakclassified");
    console.log("app is running at http://localhost:8080");
})