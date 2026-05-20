import mongoose from "mongoose";


const connectionDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database is connected successfully 🚀🚀");
    } catch (error) {
        console.log("Error connecting to database: 🚨🚨🚨", error);
    }
}

export default connectionDb