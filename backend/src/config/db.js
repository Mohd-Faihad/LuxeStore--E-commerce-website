const mongoose=require("mongoose");
const dotenv=require("dotenv");
dotenv.config();
const dbConnect=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB connected successfully!!")
    }catch(err){
        console.log(err);
    }
}

module.exports=dbConnect;