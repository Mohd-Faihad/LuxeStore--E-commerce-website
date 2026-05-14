
const Product=require("../models/product.model")


//ADD PRODUCT



exports.addProducts=async(req,res)=>{
    try{
        const{name,
            description,
            price,
            discountPrice,
            countInStock,
            sku,
            category, 
            brand,
            sizes,
            colors, 
            collections,
            material, 
            gender, 
            images,
            isFeatured,
            isPublished,
            rating,
            numReviews, 
            tags,
            dimension,
            weight}=req.body;
            if(!name||!description||
            price==null||
            discountPrice==null||
            countInStock==null||
            !sku||
            !category|| 
            !brand||
            !sizes||
            !colors|| 
            !collections){
                return res.status(400).json({
                    message:"Field required"
                })
            }

          const product=  await Product.create({
             name,
            description,
            price,
            discountPrice,
            countInStock,
            sku,
            category, 
            brand,
            sizes,
            colors, 
            collections,
            material, 
            gender, 
            images,
            isFeatured,
            isPublished,
            rating,
            numReviews, 
            tags,
            dimension,
            weight,
            user:req.user.id
            })
            // console.log(product)
            return res.status(201).json({
                message:"Product added successfully"
            })
    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Product can not be added"
        })
    }
}

//UPDATE PRODUCT


exports.updateProduct=async(req,res)=>{
    try{
        const id=req.params.id;
        const{name,
            description,
            price,
            discountPrice,
            countInStock,
            // sku,
            category, 
            brand,
            sizes,
            colors, 
            collections,
            material, 
            gender, 
            images,
            isFeatured,
            isPublished,
            rating,
            numReviews, 
            tags,
            dimension,
            weight}=req.body;
        if(!id){
            return res.status(400).json({
                message:"Product ID not selected"
            })
        }

           const currProduct= await Product.findById(id);

        const product=   new Product({
            name:name||currProduct.name,
            description:description||currProduct.description,
            price:price||currProduct.price,
            discountPrice:discountPrice||currProduct.discountPrice,
            countInStock:countInStock||currProduct.countInStock,
            // sku:sku||currProduct.sku,
            category:category||currProduct.category, 
            brand:brand||currProduct.brand,
            sizes:sizes||currProduct.sizes,
            colors:colors||currProduct.colors, 
            collections:collections||currProduct.collections,
            material:material||currProduct.material, 
            gender:gender||currProduct.gender, 
            images:images||currProduct.images,
            isFeatured,
            isPublished,
            rating:rating||currProduct.rating,
            numReviews:numReviews||currProduct.numReviews, 
            tags:tags||currProduct.tags,
            dimension:dimension||currProduct.dimension,
            weight:weight||currProduct.weight,
            user:req.user.id
           })

           product.save()
           console.log(product)
           return res.status(201).json({
            message:"Product updated successfully"
           })

    }catch(err){
        console.log(err)
        return res.status(500).json({
            message:"Product can not be updated"
        })
    }
}


//DELETE PRODUCT


exports.deleteProduct=async(req,res)=>{
    try{
        const {id}=req.params;
        if(!id){
            return res.status(400).json({
              message:  "Valid Product ID not received"
            })
        }
        const product=await Product.findById(id);
        if(product){

            await Product.findByIdAndDelete(id);
            return res.status(200).json({
                message:"Product deleted successfully"
            })
        }
        else{
            return res.status(400).json({
                message:"Product not exist"
            })
        }
    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Product can not be deleted"
        })
    }
}


//GET PRODUCT WITH OPTIONAL QUERY
exports.getProduct=async(req,res)=>{
    try{
        const{collection,
            size,
            color,
            gender,
            minPrice,
            maxPrice,
            sortBy,
            search,
            category,
            material,
            brand,
            limit}=req.query;

            const query={};
            if(collection && collection.toLocaleString()!=="all"){
                query.collections=collection;
            }
            if(category && category.toLocaleString()!=="all"){
                query.category=category;
            }
            if(material){
                query.material=material;
            }
            if(brand){
                query.brand={$in:brand.split(",")};
            }
            if(size){
                query.sizes={$in:size.split(",")};
            }
            if(color){
                query.colors={$in:[color]}
            }
            if(gender){
                query.gender=gender;
            }
            if(minPrice||maxPrice){
                query.price={};
                if(minPrice){
                    query.price.$gte=Number(minPrice);
                }
                if(maxPrice){
                    query.price.$lte=Number(maxPrice);
                }

            }

            if(search){
                query.$or=[
                    {name:{$regex:search, $options:"i"}},
                    {description:{$regex:search, $options:"i"}},
                ]
            }
            let sort={};
            if(sortBy){
                if(sortBy==="priceAsc"){
                    sort.price=1;
                }
                if(sortBy==="priceDesc"){
                    sort={price:-1};
                }
                if(sortBy==="popularity"){
                    sort={rating:-1}
                }
            }

            let products=await Product.find(query).sort(sort).limit(Number(limit)||0);
            res.json(products);
            

    }catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not fetch products"
        })
    }
}

exports.getProductWithId=async(req,res)=>{
    try{
        const {id}=req.params;
        if(!id){
            return res.status(400).json({
                message:"Select product"
            })
        }
        const product=await Product.findById(id);
        return res.status(200).json({
            product
        })

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not find product"
        })
    }
}

exports.getSimilarProducts=async(req,res)=>{
    try{

        const id=req.params.id;
        if(!id){
                return res.status(400).json({
                    message:"Select product"
                })
            }
        const product=await Product.findOne({_id:id},{gender:1,category:1,_id:0});
        // console.log(product);
        const similarProduct=await Product.find({gender:product.gender,category:product.category});
       return res.status(200).json({
            similarProduct
        })
    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not find similar product"
        })
    }
}

exports.getBestSeller=async(req,res)=>{
    try{
        const bestSeller=await Product.find({}).sort({rating:-1}).limit(8);
        console.log(bestSeller)
        return res.status(200).json({
            bestSeller
        })
    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not find best seller products"
        })
    }
}

exports.getLatestProducts=async(req,res)=>{
    try{
        const latestProducts=await Product.find().sort({createdAt:-1}).limit(8);
        return res.status(200).json({
            latestProducts
        })
    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Can not get latest products"
        })
    }
}