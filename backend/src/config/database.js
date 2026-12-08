// ==============================================================================
// MongoDB Connection via Mongoose
// ==============================================================================

import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn(
      '[MongoDB] MONGODB_URI not set. Copy backend/.env.example to backend/.env and set your connection string.'
    );
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
}

export const isConnected = () => mongoose.connection.readyState === 1;

mongoose.connection.on('disconnected', () => {
  console.warn('[MongoDB] Disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('[MongoDB] Error:', err.message);
});
