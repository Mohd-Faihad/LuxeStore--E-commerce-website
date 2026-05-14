const mongoose=require("mongoose");

const cartItemSchema=new mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },
    name:String,
    image:String,
    price:Number,
    size:String,
    color:String,
    quantity:{
        type:Number,
        defualt:1
    }
},{timestamps:true})

const cartSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    guestId:{
        type:String
    },
    products:[cartItemSchema],
    totalPrice:{
        type:Number,
        defualt:0
    }
},{timestamps:true})
module.exports=mongoose.model("Cart",cartSchema);