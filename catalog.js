const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://riyamaan2019_db_user:riya123@cluster0.cqfq6ak.mongodb.net/?appName=Cluster0")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const variantSchema = new mongoose.Schema({
    sku: String,
    color: String,
    price: Number,
    stock: Number
});

const reviewSchema = new mongoose.Schema({
    userId: String,
    rating: Number,
    comment: String
});

const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    variants: [variantSchema],
    reviews: [reviewSchema]
});

const Product = mongoose.model("Product", productSchema);

async function run() {

    await Product.deleteMany({});

    await Product.insertMany([

        {
            name: "T-Shirt",
            category: "Clothing",
            variants: [
                { sku: "12345-5", color: "red", price: 19.99, stock: 5 }
            ],
            reviews: [
                { userId: "1", rating: 4, comment: "Nice" },
                { userId: "2", rating: 5, comment: "Good" }
            ]
        },

        {
            name: "Headphones",
            category: "Electronic",
            variants: [
                { sku: "HP-001", color: "Black", price: 199.99, stock: 10 }
            ],
            reviews: [
                { userId: "3", rating: 4, comment: "Great" },
                { userId: "4", rating: 3, comment: "Average" }
            ]
        },

        {
            name: "Oudphones",
            category: "Outdoor",
            variants: [
                { sku: "96765-B", color: "Black", price: 35.99, stock: 2 }
            ],
            reviews: [
                { userId: "5", rating: 5, comment: "Excellent" }
            ]
        }

    ]);

    const lowStockProducts = await Product.aggregate([
        { $unwind: "$variants" },
        { $match: { "variants.stock": { $lt: 6 } } },
        { $project: { name: 1, variants: 1 } }
    ]);

    console.log("\nAggregation Result");
    console.log("LowStockProducts =", lowStockProducts);

    const categoryRatings = await Product.aggregate([
        { $unwind: "$reviews" },
        {
            $group: {
                _id: "$category",
                avgCategoryRating: { $avg: "$reviews.rating" }
            }
        }
    ]);

    console.log("\nAggregation Result");
    console.log("categoryRatings =", categoryRatings);

}

run();
