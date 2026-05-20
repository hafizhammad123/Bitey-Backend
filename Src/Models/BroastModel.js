import mongoose from "mongoose";

const broastItemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: { 
        type: Number,
        required: true,
    },
    image : {
        type: String,
        required: true,
    }
})

const broastItem = mongoose.model("BroastItem", broastItemSchema)
export default broastItem