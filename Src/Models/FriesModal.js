import mongoose from "mongoose";


const FriesItemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    lgPrice: {
        type: String,
        required: true,
    },

    image: {
        type: String,
        required: true,
    }
})

const friesItem = mongoose.model("FriesItems", FriesItemSchema)
export default friesItem;