const express=require("express");
const{subscribeUser}=require("../controllers/subscribe.controller")
const router=express.Router();

router.post('/',subscribeUser);

module.exports=router;