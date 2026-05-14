const { MongoInvalidArgumentError } = require("mongodb");
const mongoose=require("mongoose");

const checkoutItemSchema=new mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        required:true,
    },
    price:{
        type:String,
        reuqired:true
    },
    size:String,
    color:String,
    quantity:{
        type:Number,
        required:true
    }
},{_id:false})

const checkoutSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    checkoutItem:[checkoutItemSchema],
    shippingAddress:{
        address:String,
        city:String,
        pinCode:String,
        country:String
        },
    paymentMethod:{
        type:String,
        required:true
    },
    totalPrice:{
        type:Number,
        required:true
    },
    isPaid:{
        type:Boolean,
        default: false,
        required:true
    },
    paidAt:{
        type:Date,
        // default: Date.now(),
        // required:true
    },
    paymentStatus:{
        type:String,
        default:"Pending"
    },
    paymentDetails:{
        type:mongoose.Schema.Types.Mixed
    },
    isFinalized:{
        type:Boolean,
        default:false
    },
    finalizedAt:{
        type:Date,
        // default: Date.now()
    },

},{timestamps:true});

module.exports=mongoose.model("Checkout",checkoutSchema);