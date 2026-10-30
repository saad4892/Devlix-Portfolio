import dns from "dns";
import mongoose from "mongoose";
import { env } from "@/lib/env";

// Local Windows / ISP DNS sometimes blocks mongodb+srv SRV lookups.
// Do NOT override DNS on Netlify/AWS Lambda — that breaks Atlas connectivity.
const isServerless =
  process.env.NETLIFY === "true" ||
  Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME);

if (!isServerless && process.platform === "win32") {
  try {
    dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
    dns.setDefaultResultOrder("ipv4first");
  } catch {
    /* ignore in restricted runtimes */
  }
}

const globalForMongoose = globalThis;

if (!globalForMongoose.mongooseCache) {
  globalForMongoose.mongooseCache = { conn: null, promise: null };
}

export async function connectDB() {
  const cache = globalForMongoose.mongooseCache;

  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    // Serverless: tiny pool. VPS/local: allow parallel page queries.
    const pool = isServerless ? 1 : 10;
    cache.promise = mongoose.connect(env.mongodbUri, {
      bufferCommands: false,
      maxPoolSize: pool,
      minPoolSize: isServerless ? 0 : 1,
      serverSelectionTimeoutMS: 8000,
      socketTimeoutMS: 20000,
      family: 4,
    });
  }

  try {
    cache.conn = await cache.promise;
  } catch (error) {
    cache.promise = null;
    throw error;
  }

  return cache.conn;
}
