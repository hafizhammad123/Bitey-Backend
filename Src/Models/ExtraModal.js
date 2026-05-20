import mongoose from "mongoose";

const ExtraSchema = new mongoose.Schema({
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

const ExtraItem = mongoose.model("ExtraItem", ExtraSchema)
export default ExtraItem;