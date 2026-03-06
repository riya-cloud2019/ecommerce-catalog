import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;

export default async function handler(req, res) {

  await mongoose.connect(uri);

  const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    variants: [
      {
        sku: String,
        color: String,
        price: Number,
        stock: Number
      }
    ]
  });

  const Product =
    mongoose.models.Product || mongoose.model("Product", productSchema);

  const lowStockProducts = await Product.aggregate([
    { $unwind: "$variants" },
    { $match: { "variants.stock": { $lt: 10 } } }
  ]);

  res.status(200).json({
    LowStockProducts: lowStockProducts
  });
}