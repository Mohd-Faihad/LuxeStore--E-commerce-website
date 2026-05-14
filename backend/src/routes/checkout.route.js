const express=require("express");
const{createCheckout,paidCheckout,finalizeCheckout}=require("../controllers/checkout.controller")
const{auth}=require("../middlewares/auth.middleware")

const router=express.Router();
router.post('/',auth,createCheckout);
router.put('/:id/pay',auth,paidCheckout);
router.post('/:id/finalize',auth,finalizeCheckout);




module.exports=router;