import mongoose from "mongoose";

const connectDb = async () => {
    const MONGO_URI = process.env.MONGO_URI;
    if (!MONGO_URI) {
        throw new Error("Database URL is not provided.")
    }
    try {
        await mongoose.connect(MONGO_URI)
        console.log("DB Connected Successfully")
    } catch (error) {
        console.log("Database Connection Failed.")
        console.log({ error })
    }
}

export default connectDb