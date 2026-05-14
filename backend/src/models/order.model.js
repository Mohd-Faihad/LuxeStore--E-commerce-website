const mongoose=require("mongoose");


const orderItemSchema=new mongoose.Schema({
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
},{_id:false});

const orderSchema=new mongoose.Schema({
     user:{
            type:mongoose.Schema.Types.ObjectId,
            required:true
        },
        orderItem:[orderItemSchema],
        shippingAddress:{
            address:String,
            city:String,
            pinCode:String,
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
            default: Date.now(),
            required:true
        },
       isDelivered:{
        type:Boolean,
        defualt:false
       },
       deliveredAt:{
        type:Date,
        // default: Date.now()
       },
       paymentStatus:{
        type:String,
        default:"Pending"
       },
       status:{
        type:String,
        enum:["Processing","Shipped","Delivered","Cancelled"],
        default:"Processing"
       }
},{timestamps:true});

module.exports=mongoose.model("Order",orderSchema);