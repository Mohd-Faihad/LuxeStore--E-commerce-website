const express=require("express");
const {userRegister,userLogin,userDetails,userLogout}=require("../controllers/userAuth.controller");
const{auth}=require('../middlewares/auth.middleware')
const router=express.Router();

router.post("/register",userRegister);
router.post('/login',userLogin);
router.get('/profile',auth,userDetails);
router.post('/logout',auth,userLogout);



module.exports=router;