import { v2 as cloudinary } from 'cloudinary';
import productModel from '../models/productModel.js';
import mongoose from 'mongoose';

// Function for add product
const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

        // Validation
        if (!name || !description || !price || !category || !subCategory) {
            return res.status(400).json({ 
                success: false, 
                message: "All required fields must be provided" 
            });
        }

        // Check if files exist before accessing them
        const image1 = req.files?.image1?.[0];
        const image2 = req.files?.image2?.[0];
        const image3 = req.files?.image3?.[0];
        const image4 = req.files?.image4?.[0];

        const images = [image1, image2, image3, image4].filter(item => item !== undefined);

        if (images.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: "At least one product image is required" 
            });
        }

        // Upload images to Cloudinary
        let imagesUrl = await Promise.all(
            images.map(async (item) => {
                try {
                    let result = await cloudinary.uploader.upload(item.path, {
                        resource_type: 'image',
                        folder: 'products', // Organize uploads in folders
                        transformation: [
                            { width: 800, height: 600, crop: 'limit' },
                            { quality: 'auto' }
                        ]
                    });
                    return result.secure_url;
                } catch (uploadError) {
                    console.error('Cloudinary upload error:', uploadError);
                    throw new Error('Failed to upload image');
                }
            })
        );

        // Parse and validate sizes
        let parsedSizes;
        try {
            parsedSizes = JSON.parse(sizes);
            if (!Array.isArray(parsedSizes)) {
                throw new Error('Sizes must be an array');
            }
        } catch (parseError) {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid sizes format" 
            });
        }

        const productData = {
            name: name.trim(),
            description: description.trim(),
            price: Number(price),
            category: category.trim(),
            subCategory: subCategory.trim(),
            bestseller: bestseller === "true",
            sizes: parsedSizes,
            image: imagesUrl,
            date: Date.now()
        };

        // Validate price
        if (isNaN(productData.price) || productData.price <= 0) {
            return res.status(400).json({ 
                success: false, 
                message: "Price must be a valid positive number" 
            });
        }

        console.log('Product Data:', productData);

        const product = new productModel(productData);
        await product.save();

        res.status(201).json({ 
            success: true, 
            message: "Product added successfully",
            product: product
        });

    } catch (error) {
        console.error('Add Product Error:', error);
        res.status(500).json({ 
            success: false, 
            message: error.message || "Internal server error" 
        });
    }
};

// Function for list products
const listProducts = async (req, res) => {
    try {
        const { page = 1, limit = 10, category, subCategory } = req.query;
        
        // Build filter object
        const filter = {};
        if (category) filter.category = category;
        if (subCategory) filter.subCategory = subCategory;

        // Calculate pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        
        const products = await productModel
            .find(filter)
            .sort({ date: -1 }) // Sort by newest first
            .limit(parseInt(limit))
            .skip(skip);

        const total = await productModel.countDocuments(filter);

        res.json({
            success: true,
            products,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                totalProducts: total,
                hasNext: skip + products.length < total,
                hasPrev: parseInt(page) > 1
            }
        });

    } catch (error) {
        console.error('List Products Error:', error);
        res.status(500).json({ 
            success: false, 
            message: error.message || "Failed to fetch products" 
        });
    }
};

// Function for removing product
const removeProduct = async (req, res) => {
    try {
        const { id } = req.body;

        // Validate product ID
        if (!id) {
            return res.status(400).json({ 
                success: false, 
                message: "Product ID is required" 
            });
        }

        // Validate MongoDB ObjectId format
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid product ID format" 
            });
        }

        // Check if product exists and get product data
        const product = await productModel.findById(id);
        if (!product) {
            return res.status(404).json({ 
                success: false, 
                message: "Product not found" 
            });
        }

        // Delete images from Cloudinary (optional but recommended)
        if (product.image && product.image.length > 0) {
            const deletePromises = product.image.map(async (imageUrl) => {
                try {
                    const publicId = imageUrl.split('/').pop().split('.')[0];
                    await cloudinary.uploader.destroy(`products/${publicId}`);
                } catch (deleteError) {
                    console.warn('Failed to delete image from Cloudinary:', deleteError);
                }
            });
            await Promise.allSettled(deletePromises);
        }

        // Remove product from database
        await productModel.findByIdAndDelete(id);

        res.json({ 
            success: true, 
            message: "Product removed successfully" 
        });

    } catch (error) {
        console.error('Remove Product Error:', error);
        res.status(500).json({ 
            success: false, 
            message: error.message || "Failed to remove product" 
        });
    }
};

// Function for single product info
const singleProduct = async (req, res) => {
    try {
        const { productid } = req.params;

        // Validate product ID
        if (!productid) {
            return res.status(400).json({ 
                success: false, 
                message: "Product ID is required" 
            });
        }

        // Validate MongoDB ObjectId format
        if (!mongoose.Types.ObjectId.isValid(productid)) {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid product ID format" 
            });
        }

        const product = await productModel.findById(productid);
        
        if (!product) {
            return res.status(404).json({ 
                success: false, 
                message: "Product not found" 
            });
        }

        res.json({ 
            success: true, 
            product 
        });

    } catch (error) {
        console.error('Single Product Error:', error);
        res.status(500).json({ 
            success: false, 
            message: error.message || "Failed to fetch product" 
        });
    }
};

export { listProducts, addProduct, removeProduct, singleProduct };