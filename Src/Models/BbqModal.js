import mongoose from "mongoose";

const bbqItemSchema = new mongoose.Schema({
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

const bbqItem = mongoose.model("BbqItem", bbqItemSchema)
export default bbqItem;