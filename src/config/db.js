import mongoose from "mongoose";

const dbConnect = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_DB_URI);
        console.log("DB connected", conn.connection.host);

    } catch (err) {
        console.log("DB connection failed", err.message);
        process.exit(1);
    }
}

export default dbConnect;