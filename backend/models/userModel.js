import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} }
}, { 
    minimize: false,
    timestamps: true // Added timestamps for createdAt and updatedAt
});

// Fixed: Use consistent naming - "User" (capitalized) following conventions
const userModel = mongoose.models.User || mongoose.model('User', userSchema);

export default userModel;