const express=require("express");
const app=express();
const dotenv=require("dotenv");
const dbConnect=require("../backend/src/config/db")
const userRouter=require("./src/routes/userRoute.route");
const productRouter=require('./src/routes/product.route');
const cartRouter=require('./src/routes/cart.route');
const checkoutRouter=require('./src/routes/checkout.route');
const orderRouter=require("./src/routes/order.route"); 
const uploadRouter=require("./src/routes/upload.route");
const subscribeRouter=require('./src/routes/subscribe.route');
const adminRouter=require("./src/routes/admin.route");

const cookieParser=require("cookie-parser")
dotenv.config();
const PORT=process.env.PORT||4000;
dbConnect();
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>{
    res.send("Hello from server");
})
 app.use('/api/v1/user',userRouter);
 app.use('/api/v1/product',productRouter);
 app.use('/api/v1/cart',cartRouter);
 app.use('/api/v1/checkout',checkoutRouter);
 app.use('/api/v1/order',orderRouter);
 app.use('/api/v1/upload',uploadRouter);
 app.use('/api/v1/subscribe',subscribeRouter);
 app.use('/api/v1/admin',adminRouter);
 

app.listen(PORT,(req,res)=>{
    console.log(`server is running on ${PORT}`);
})
