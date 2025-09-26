import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: [String], required: true }, // More specific array type
    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    sizes: { type: [String], required: true }, // More specific array type
    bestseller: { type: Boolean, default: false }, // Added default value
    date: { type: Date, default: Date.now } // Changed to Date type with default
});

// Fixed: Use consistent naming - either "product" or "Product" (capitalized is conventional)
const productModel = mongoose.models.Product || mongoose.model("Product", productSchema);

export default productModel;