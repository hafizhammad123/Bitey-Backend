import mongoose from "mongoose";


const LasagnaItemSchema = new mongoose.Schema({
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

const lasagnaItem = mongoose.model("LasagnaItems", LasagnaItemSchema)
export default lasagnaItem;