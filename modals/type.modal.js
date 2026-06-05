const {Schema,model}=require("mongoose")

const typeSchema=new Schema({
    name:{
        type:String,
        require:true
    }
},
{timestamps:true}
);

const Type=model("Type",typeSchema);
module.exports=Type;