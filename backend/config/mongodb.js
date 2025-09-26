import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("DB Connected");
        });

        mongoose.connection.on('error', (error) => {
            console.log("DB Connection Error:", error);
        });

        mongoose.connection.on('disconnected', () => {
            console.log("DB Disconnected");
        });

        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);
        process.exit(1); // Exit the process if database connection fails
    }
};

export default connectDB;