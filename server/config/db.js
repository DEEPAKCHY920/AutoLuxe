import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;
  if (!mongoURI) {
    console.warn("WARNING: MONGODB_URI is not set in environment variables.");
    console.warn("Backend will fall back to using an in-memory mock database state.");
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    console.warn("Backend will fall back to using an in-memory mock database state.");
    return false;
  }
};

export default connectDB;
