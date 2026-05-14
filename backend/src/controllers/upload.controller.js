const cloudinary=require("../utility/cloudinary");
// const upload=require("../middlewares/multer.middleware");
const fs=require("fs");

exports.uploadFile=async(req,res)=>{
    try{
       const response= await cloudinary.uploader.upload(req.file.path);
        fs.unlinkSync(req.file.path);
        return res.status(201).json({
            message:"File uploaded successfully",
            url:response.secure_url
        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not uplaod file"
        })
    }
}
