const mongoose=require("mongoose");


const subscribeSchema=new mongoose.Schema({
    email:{
        type:String,
        unique:true,
        required:true,
        lowercase:true
    },
    subsrcibedAt:{
        type:Date,
        default:Date.now()
    }
})

module.exports=mongoose.model("Subscribe",subscribeSchema);