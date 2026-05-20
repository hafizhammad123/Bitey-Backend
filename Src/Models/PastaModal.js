import mongoose from "mongoose";


const PastaItemSchema = new mongoose.Schema({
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

const pastaItem = mongoose.model("PastaItems", PastaItemSchema)
export default pastaItem;