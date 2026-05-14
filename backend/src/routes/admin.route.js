const express=require("express");
const {getAdmin,addAdmin,updateAdmin,removeAdmin}=require("../controllers/admin.controller")
const{auth}=require("../middlewares/auth.middleware");
const{role}=require("../middlewares/role.middleware");
const{getAllOrders,getAllProducts}=require("../controllers/adminProducts.controller")
const router=express.Router();

router.get("/",auth,role,getAdmin);
router.post('/',auth,role,addAdmin);
router.put('/:id',auth,role,updateAdmin);
router.delete('/:id',auth,role,removeAdmin);
router.get('/products',auth,role,getAllProducts);
router.get('/orders',auth,role,getAllOrders);

module.exports=router;