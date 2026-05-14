 const User=require("../models/user.model");
 const {auth}=require("../middlewares/auth.middleware");
 const{role}=require("../middlewares/role.middleware");
 const bcrypt=require("bcrypt");

 exports.getAdmin=async(req,res)=>{
    try{
        const users=await User.find({role:"Admin"});
        return res.status(200).json({
            users
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Admin users can be fetched"
        })

    }
 }

 exports.addAdmin=async(req,res)=>{
    try{
        const{name,email,password,role}=req.body;
        const user=await User.findOne({email:email});
        // console.log(user)
        if(user){
            return res.status(400).json({
                message:"User already exist"
            })
        }

        const hashPassword=await bcrypt.hash(password,10);
     const registeredUser=   await User.create({
            name,
            email,
            password:hashPassword,
            role
        })
        return res.status(201).json({
            message:"User register successfully",
            registeredUser
        })

    }catch(err){

        console.log(err);
        return res.status(500).json({
            message:"User can not register"
        })
    }
 }


 exports.updateAdmin=async(req,res)=>{
    try{
        const id=req.params.id;
        const user=await User.findById(id);
        // console.log(user)
        if(!user){
            return res.status(400).json({
                message:"User not exist"
            })
        }
        const{email,name,role}=req.body;
       
      const newUser=await User.findByIdAndUpdate(id,{
        email:email?email:user.email,
        password:user.password,
        name:name?name:user.name,
        role:role?role:user.role
      },{new:true})
        return res.status(200).json({
            message:"Changes updated successfully",
            newUser
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not update changes"
        })
    }
 }

 exports.removeAdmin=async(req,res)=>{
    try{
        const id=req.params.id;
        const user=await User.findById(id);
        if(!user){
            return res.status(400).json({
                message:"User not exist"
            })
        }
        await User.findByIdAndDelete(id);
        return res.status(200).json({
            message:"User deleted successfully"
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not remove user"
        })
    }
 }