const express=require("express");
const{getOrderById,getOrders,updateOrderStatus,removeOrder}=require("../controllers/order.controller");
const{auth}=require("../middlewares/auth.middleware");
const{role}=require('../middlewares/role.middleware')
const router=express.Router();

router.get('/',auth,role,getOrders);
router.get('/:id',auth,role,getOrderById);
router.put('/:id',auth,role,updateOrderStatus);
router.delete("/:id",auth,role,removeOrder);
module.exports=router;