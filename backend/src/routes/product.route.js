const express=require("express");
const {addProducts,updateProduct,getLatestProducts,deleteProduct,getProduct,getProductWithId,getSimilarProducts,getBestSeller}=require('../controllers/product.controller');
const {auth}=require('../middlewares/auth.middleware');
const {role}=require('../middlewares/role.middleware');
const router=express.Router();

router.post('/add',auth,role,addProducts);
router.put('/update/:id',auth,role,updateProduct);
router.delete('/remove/:id',auth,role,deleteProduct);
router.get('/products',getProduct);
// router.get('/:id',getProductWithId);
router.get('/similar/:id',getSimilarProducts);
router.get('/bestSeller',getBestSeller);
router.get('/latest',getLatestProducts);
module.exports=router;

