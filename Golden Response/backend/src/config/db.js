import mongoose from 'mongoose';

const connectDB = async (mongoUri) => {
  const uri = mongoUri || process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI not provided');
  await mongoose.connect(uri, { dbName: 'mern_blog' });
  console.log('MongoDB connected');
};

export default connectDB;
