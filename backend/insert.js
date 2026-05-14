const mongoose =require("mongoose");
const dotenv=require("dotenv");
const productsArray=require("./data/products")
const Product=require("./src/models/product.model");
const User=require("./src/models/user.model")

dotenv.config();
async function connectDatabase(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
    }catch(err){
        console.log("Error while connectiong with DB: ",err);
    }
}
 connectDatabase();

async function insertdocs(){
    try{
        const user=await User.findOne({role:"Admin"});
        console.log("user:" ,user);
        const userId=user._id;
        // console.log(userId);
        await Product.deleteMany();
        productsArray.map((val)=>Product.insertOne({...val,user:userId}));
    }catch(err){
        console.log("Error while inserting data into DB", err);
    }
}

insertdocs();