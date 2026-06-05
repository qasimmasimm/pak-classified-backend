const {Schema,model}=require("mongoose")

const areaSchema=new Schema({
    name:{
        type:String,
        require:true
    }
},
{timestamps:true}
);

const Area=model("Area",areaSchema);
module.exports=Area;