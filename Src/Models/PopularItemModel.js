import mongoose from "mongoose";


const popularItemSchema = new mongoose.Schema({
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

const popularItem = mongoose.model("PopularItem", popularItemSchema)
export default popularItem