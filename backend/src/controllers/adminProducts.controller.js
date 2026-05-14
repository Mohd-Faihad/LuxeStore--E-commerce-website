const Order=require("../models/order.model");
const Products=require("../models/product.model");

exports.getAllProducts=async(req,res)=>{
    try{
        const products=await Products.find()
        if(!products){
            return res.status(400).json({
                message:"No products"
            })
        }
        return res.status(200).json({
            products
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not fetch products"
        })
    }
}

exports.getAllOrders=async(req,res)=>{
    try{
        const orders=await Order.find();
        if(!orders){
            return res.status(400).json({
                message:"No orders"
            })
        }
        return res.status(200).json({
            orders
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not get orders"
        })
    }
}