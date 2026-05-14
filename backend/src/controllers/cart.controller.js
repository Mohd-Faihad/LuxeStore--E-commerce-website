const Cart=require('../models/cart.model');
const Product=require("../models/product.model")

async function getCart(userId,guestId){
    if(userId){
        const usercart= await Cart.findOne({user:userId});
        console.log(usercart);
        return usercart;
    }
    if(guestId){
        const guestCart=await Cart.findOne({guestId:guestId});
        console.log(guestCart);
        return guestCart;
    }
    return null;
}
//ADD ITEMS TO CART FOR GUEST OR LOGGED IN USERS
exports.addToCart=async(req,res)=>{
    try{
        const{productId,quantity,size,color,guestId,userId}=req.body;
        console.log(guestId)
       const product= await Product.findById(productId);
       if(!product){
        return res.status(404).json({
            message:"Product not found"
        })
       }
       let cart= await getCart(userId,guestId);
       if(cart){
        const productIndex=cart.products.findIndex(
            (p)=>
                p.productId.toString()===productId && p.size==size && p.color===color
        );
        if(productIndex>-1){
            cart.products[productIndex].quantity+=quantity;

        }
        else{
            cart.products.push({
                productId,
                name:product.name,
                image:product.images[0].url,
                price:product.price,
                size,
                color,
                quantity
            });
        }

        cart.totalPrice=cart.products.reduce((acc,item)=>acc+item.price*item.quantity,0);
        await cart.save();
        return res.status(200).json({
            cart
        })
       }
       else{
        const newCart=await Cart.create({
            user:userId ? userId:undefined,
            guestId:guestId? guestId:"guest_"+new Date().getTime(),
            products:[{
                productId,
                name:product.name,
                image:product.images[0].url,
                price:product.price,
                size,
                color,
                quantity
            }],
            totalPrice:product.price*quantity

        });
        return res.status(201).json({
            newCart
        })
       }
    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not add item into cart"
        })
    }
}



//UPDATE THE CART




exports.updateCart=async(req,res)=>{
    try{
        const{productId,quantity,color,size,guestId,userId}=req.body;
        const product=await Product.findById(productId);
        if(!product){
            return res.status(404).json({
                message:"Product not found"
            })
        }
        const cart=getCart(userId,guestId);
        const productIndex=cart.products.findIndex((p)=>
            p.productId.toString()===productId && p.color===color && p.size===size
        )

        if(productIndex>-1){
            cart.products[productIndex].quantity+=quantity;
        }
        else{
            cart.products.push({
                productId,
                name:product.name,
                size,
                price:product.price,
                color,
                quantity,
                image:product.images[0].url


            })
        }
        cart.totalPrice=cart.products.reduce((acc,item)=>acc+item.price*item.quantity,0);
        await cart.save();
        return res.status(200).json({
            message:"Cart updated successfully"
        })
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not update cart"
        })
    }
}


//REMOVE PRODUCT FROM THE CART




exports.removeProductFromCart=async(req,res)=>{
    try{
        const{productId,color,size,userId,guestId}=req.body;
        const product=await Product.findById(productId);
        if(!product){
            return res.status(404).json({
                message:"Product not found"
            })
        }
        const cart=getCart(userId,guestId);
        const productIndex=cart.products.findIndex((p)=>
        p.productId.toString()===productId && p.color===color && p.size===size
        )

        cart.products.splice(productIndex,1);
        cart.totalPrice=cart.products.reduce((acc,item)=>acc+item.price*item.quantity,0);
        cart.save();
        return res.status(200).json({
            message:"Product deleted successfully"
        })
    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not delete product"
        })
    }
}

//GET CART DETAILS

exports.fetchCart=async(req,res)=>{
   try{
     const{userId,guestId}=req.query;
    const cart=getCart(userId,guestId);
    if(cart){

        return res.status(200).json({
            cart
        })
    }
    else{
        return res.status(404).json({
            message:"Cart not found"
        })
    }
   }catch(err){
    console.log(err);
    return res.status(500).json({
        message:"Can not get cart"
    })
   }
}


//MERGE GUEST CART WITH USER/LOGGED IN CART

exports.mergeCart=async(req,res)=>{

    try{
        const{guestId}=req.body;
        const guestCart=await Cart.findOne({guestId:guestId});
        const userCart=await Cart.findById(req.user.id);
        if(guestCart){
            if(guestCart.products.length==0){
                return res.status(400).json({
                    message:"Guest cart is empty"
                })
            }
            if(userCart){
                guestCart.products.forEach((guestItem)=>{
                    const productIndex=userCart.products.findIndex((item)=>
                    item.productId.toString()===guestItem.productId.toString() && 
                    item.size==guestItem.size && 
                    item.color===guestItem.color);
                    if(productIndex>-1){
                        userCart.products[productIndex].quantity+=guestItem.quantity;
                    }
                    else{
                        userCart.products.push(guestItem);
                    }
                });
                userCart.totalPrice=userCart.products.reduce((acc,item)=>acc+item.price*item.quantity,0)
                await userCart.save();

                try{
                    await Cart.findOneAndDelete({guestId})
                }catch(err){
                    console.log("While deleting user cart ",err)
                }
                res.status(200).json({
                    userCart
                })
            }
            else{
                guestCart.user=req.user.id;
                guestCart.guestId=undefined;
                await guestCart.save();
                res.status(200).json({
                    guestCart
                })
            }
        }
        else{
            if(userCart){
                return res.status(200).json({
                    userCart
                })
            }
            res.status(404).json({
                message:"Guest Cart not found"
            })
        }
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message:"Can not merge carts"
        })
    }
}



