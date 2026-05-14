const Subscribe=require("../models/subscribe.model");

exports.subscribeUser=async(req,res)=>{

    try{
        const{email}=req.body;
        const subscribe=await Subscribe.findOne({email});
        if(subscribe){
            return res.status(400).json({
                message:"User already subscribed"
            })
        }
       let newSubscribe=new Subscribe({email})
        await newSubscribe.save();
        return res.status(201).json({
            message:"Email subscribed successfully"
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not subscribe email,try again"
        })
    }
}