const Checkout=require('../models/checkout.model');
const Order=require("../models/order.model");
const Cart=require('../models/cart.model');


exports.createCheckout=async(req,res)=>{
    try{
        const{checkoutItem,shippingAddress,paymentMethod,totalPrice}=req.body;
        if(!checkoutItem||checkoutItem.length===0){
            return res.status(404).json({
                message:"Checkout Items are not present"
            })
        }

      const checkout=  await Checkout.create({
            user:req.user.id,
            checkoutItem:checkoutItem,
            shippingAddress:shippingAddress,
            paymentMethod:paymentMethod,
            totalPrice:totalPrice,
        });
        return res.status(201).json({
            checkout
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not create checkout"
        })
    }
}

exports.paidCheckout=async(req,res)=>{
    try{
        const{paymentStatus,paymentDetails}=req.body;
        const id=req.params.id;
        console.log(id)
        const checkout=await Checkout.findById(id);
        console.log(checkout)
        if(!checkout){
            return res.status(404).json({
                maessage:"Checkout not present"
            })
        }
        if(paymentStatus ==='paid'){
            checkout.isPaid=true,
            checkout.paymentStatus='paid',
            // checkout.paymentMethod=paymentMethod,
            checkout.paymentDetails=paymentDetails,
            checkout.paidAt=Date.now()
           await checkout.save();
            return res.status(200).json({
                checkout
            })
        }else {
            return res.status(400).json({
                message:"Invalid payment status"
            })
        }
    }catch(err){
        console.log(err)
        return res.status(500).json({
            message:"Can not update checkout"
        })
    }
}

exports.finalizeCheckout=async(req,res)=>{
    try{
        const checkout=await Checkout.findById(req.params.id);
        if(!checkout){
            return res.status(404).json({
                message:"Checkout not present"
            })
        }
        if(checkout.isPaid && checkout.isFinalized==false){
            const finalOrder=await Order.create({
                user:checkout.user,
                orderItem:checkout.checkoutItem,
                shippingAdress:checkout.shippingAddress,
                paymentMethod:checkout.paymentMethod,
                totalPrice:checkout.totalPrice,
                isPaid:true,
                paidAt:checkout.paidAt,
                paymentStatus:checkout.paymentStatus,
                
            });
            checkout.isFinalized=true,
            checkout.finalizedAt=Date.now();
            await checkout.save();

            await Cart.findOneAndDelete({user:checkout.user});
           return res.status(201).json({
                finalOrder
            })
        }
        else if(checkout.isFinalized){
            return res.status(400).json({
                message:"Checkout is already finalized"
            })
        }
        else{
            res.status(400).json({
                message:"Checkout is not paid"
            })
        }
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not finalize checkout"
        })
    }
} 