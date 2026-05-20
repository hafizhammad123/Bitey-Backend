import mongoose from "mongoose";

const SandwichItemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: true,
    }
})

const sandwichitem = mongoose.model("SandwichItem", SandwichItemSchema)
export default sandwichitem;