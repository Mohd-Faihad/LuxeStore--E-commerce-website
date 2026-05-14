const Order=require("../models/order.model");


exports.getOrders=async(req,res)=>{

    try{
        const orders=await Order.find({user:req.user.id}).sort({createdAt:-1});
        if(!orders){
            return res.status(404).json({
                message:"Orders not found"
            })
        }
        return res.status(200).json({ 
            orders
        })
    }catch(err){
        console.log(err)
        return res.status(500).json({
            message:"Can not get orders"
        })
    }
}

exports.getOrderById=async(req,res)=>{
    try{
        const id=req.params.id;
        const order=await Order.findById(id);
        if(!order){
            return res.status(404).json({
                message:"Order not found"
            })
        }
        return res.status(200).json({
            order
        })
    }catch(err){
        console.log(err)
        return res.status(500).json({
            message:"Can not fetch order"
        })
    }
}

exports.updateOrderStatus=async(req,res)=>{
    try{
        const id=req.params.id;
        // console.log("ID: ",id)
        let order=await Order.findById(id);
        // console.log(order)
        if(!order){
            return res.status(404).json({
                message:"Order not found"
            })
        }
        const {status,isDelivered}=req.body;
  if(order){
             order.status=status||order.status,
            order.isDelivered=isDelivered||order.isDelivered,
            order.deliveredAt=isDelivered?Date.now():order.deliveredAt
        }
        await order.save()
        return res.status(200).json({
            message:"Order status updated successfully",
            order
        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not update order status"
        })
    }
}

exports.removeOrder=async(req,res)=>{
    try{
        const id=req.params.id;
        await Order.findByIdAndDelete(id);
        return res.status(200).json({
            message:"Order removed successfully"
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not remove order"
        })
    }
}