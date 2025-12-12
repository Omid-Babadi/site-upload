import mongoose from "mongoose"
import * as dotenv from "dotenv";

dotenv.config();

export async function Connection() {
    try {
        // Get MongoDB URI from environment variables
        const mongoUri = process.env.MONGO_URI;
        
        // Validate that the URI exists
        if (!mongoUri) {
            throw new Error('MONGO_URI is not defined in environment variables');
        }

        // Connection options for better performance and stability
        const options = {
            // Use the new URL string parser
            useNewUrlParser: true,
            // Use the new server discovery and monitoring engine
            useUnifiedTopology: true,
            // Remove deprecated options
            // useFindAndModify: false, // No longer needed in Mongoose 6+
            // useCreateIndex: true,    // No longer needed in Mongoose 6+
        };

        await mongoose.connect(mongoUri);
        console.log('✅ Connected to MongoDB successfully');
        
        // Optional: Listen to connection events
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB disconnected');
        });

        // Handle graceful shutdown
        process.on('SIGINT', async () => {
            await mongoose.connection.close();
            console.log('MongoDB connection closed through app termination');
            process.exit(0);
        });

    } catch (error: any) {
        console.error('❌ MongoDB connection error:', error.message);
        process.exit(1);
    }
}