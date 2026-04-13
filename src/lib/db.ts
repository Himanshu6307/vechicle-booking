import mongoose from "mongoose";
const mongoDBurl=process.env.MONGO_URI

if (!mongoDBurl) {
    throw new Error("MONGO_URI is not defined");
}

let cache = global.connection;

if (!cache) {
    cache = global.connection = { conn: null, promise: null };
}

const connectDB = async () => {
    if (cache.conn) {
        return cache.conn;
    }

    if (!cache.promise) {
        cache.promise = mongoose.connect(mongoDBurl).then(c=>c.connection);
    }

    try {
        const conn = await cache.promise;
        return conn;
    } catch (error) {
        throw new Error("Database not connected");
    }
}

export default connectDB;