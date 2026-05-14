const User=require("../models/user.model");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const dotenv=require("dotenv");
dotenv.config();

// Register

exports.userRegister=async(req,res)=>{
try{

    const{email,name,password,role}=req.body;
    if(!email||!name||!password){
        return res.status(400).json({
            message:"All fields are required"
        })
    }

    const existUser=await User.findOne({email:email});
    if(existUser){
        return res.status(400).json({
            message:"User already exist"
        })
    }

   const hashPassword= await bcrypt.hash(password,10);
   const user=await User.create({
    email:email,
    password:hashPassword,
    name:name,
    role:role
   })
//    console.log(user);
   const payload={
    email:user.email,
    id:user._id,
    role:user.role
   }
    const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"7d"});
    // console.log(token);
    res.cookie("token",token,{
        httpOnly:true,
        secure:true
    });
    
   return res.status(201).json({
    message:"User registered successfully",
    user:user,
    token:token
   })


}catch(err){
    return res.status(500).json({
        message:"User can not register"
    })
}
}

//login

exports.userLogin=async (req,res) => {
    try{
        const{email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({
                message:"All fields are required"
            })
        }

        const user=await User.findOne({email:email});
        if(!user){
            return res.status(404).json({
                message:"User does not exist"
            })
        }
       const correctPassword=await bcrypt.compare(password,user.password);
       if(!correctPassword){
        return res.status(400).json({
            message:"Invalid password"
        })
       }
       const payload={
        email:user.email,
        role:user.role,
        id:user._id
       }
       const token =jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"7d"});
       res.cookie("token",token,{httpOnly:true,secure:true,maxAge:7*24*60*60*1000});
       return res.status(200).json({ 
        message:"User logged in successfully"
       })

    }catch(err){
        return res.status(500).json({
            message:"User can not log in"
        })
    }
    
}


//User Details

exports.userDetails=async(req,res)=>{
    try{
        const userDetails=await User.findById(req.user.id,{password:0});
        if(!userDetails){
            return res.status(404).json({
                messgae:"User not found"
            })
        }
        return res.status(200).json({
            user:userDetails
        })
    } catch(err){
        return res.status(500).json({
            message:"User details can not be fetched"
        })
    }
}


//logout

exports.userLogout=async(req,res)=>{
    try{

        const token =req.cookies.token;
        if(token){
            res.clearCookie('token');
            return res.status(200).json({
                message:"User logged out successfully"
            })
        }
        else{
            return res.status(404).json({
                message:"Token not found"
            })
        }

    }catch(err){
        return res.status(500).json({
            message:"User can not log out"
        })
    }
}