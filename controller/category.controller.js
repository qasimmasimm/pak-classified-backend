const Category=require("../modals/category.modal");

class categorycontroller{
    constructor(){

    }

    async Create(req,res){
        try{
            const obj=req.body;
            if(!obj.name){
                return res.status(400).json({message:"name is required"});
            }
            const created=await Category.create(obj);
            return res.status(201).json(created);
            
        }
        catch(err){
            console.log(err);
            return res.status(500).json({message:err.message});
        }
    }

    async GetAll(req,res){
        try{
            const found =await Category.find();
            return res.status(200).json(found);
        }
        catch(err){
            console.log(err);
            return res.status(500).json({message:err.message})
        }
    }

    async GetById(req,res){
        try{
            const id=req.params.id;
            const found =await Category.findById(id);
            if(!found){
                return res.status(404).json({message:"Category not found"});
            }
            return res.status(200).json(found);
        }
        catch(err){
            console.log(err);
            return res.status(500).json({message:err.message})
        }
    }
}

module.exports=new categorycontroller();