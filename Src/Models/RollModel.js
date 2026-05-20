import mongoose from "mongoose";

const rollSchema = new mongoose.Schema({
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

const rollItem = mongoose.model("RollItem", rollSchema)
export default rollItem;