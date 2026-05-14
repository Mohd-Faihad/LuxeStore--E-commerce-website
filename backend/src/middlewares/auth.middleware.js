const jwt=require("jsonwebtoken")
const dotenv=require("dotenv");
const User=require('../models/user.model')
dotenv.config();
exports.auth=async(req,res,next)=>{
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(400).json({
                message:"Token is missing"
            })
        }
        const decode=jwt.verify(token,process.env.JWT_SECRET);
        // console.log(decode);
        req.user=decode;
        
        next();
    }
    catch(err){
        return res.status(500).json({
            message:"Token verification failed"
        })
    }
}