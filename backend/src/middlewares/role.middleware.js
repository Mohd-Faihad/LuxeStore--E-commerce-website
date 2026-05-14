
exports.role=async(req,res,next)=>{
    try{
        const role=req.user.role;
        if(role!=="Admin"){
            return res.status(403).json({
                message:"Protected route for admin only"
            })
        }
        else{
            next();
        }

    }catch(err){

    }
}