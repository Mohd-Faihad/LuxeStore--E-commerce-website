const express=require("express");
const{addToCart,updateCart,removeProductFromCart,fetchCart,mergeCart}=require('../controllers/cart.controller')
const {auth}=require('../middlewares/auth.middleware')

const router=express.Router();

router.post('/',addToCart);
router.put('/',updateCart);
router.delete('/',removeProductFromCart);
router.get('/',fetchCart);
router.post('/merge',auth,mergeCart);

module.exports=router;