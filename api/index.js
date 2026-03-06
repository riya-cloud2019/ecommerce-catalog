import mongoose from "mongoose";

const MONGO_URI = "mongodb+srv://riyamaan2019_db_user:riya123@cluster0.cqfq6ak.mongodb.net/ecommerceDB";

const variantSchema = new mongoose.Schema({
  sku:String,
  color:String,
  price:Number,
  stock:Number
});

const productSchema = new mongoose.Schema({
  name:String,
  category:String,
  variants:[variantSchema],
  avgRating:Number
});

const Product = mongoose.models.Product || mongoose.model("Product",productSchema);

export default async function handler(req,res){

await mongoose.connect(MONGO_URI);

const lowStock = await Product.aggregate([
{ $unwind:"$variants"},
{ $match:{"variants.stock":{$lt:6}}},
{ $project:{name:1,variants:1}}
]);

const categoryRatings = await Product.aggregate([
{
$group:{
_id:"$category",
avgCategoryRating:{$avg:"$avgRating"}
}
}
]);

res.json({
LowStockProducts:lowStock,
categoryRatings:categoryRatings
});
}