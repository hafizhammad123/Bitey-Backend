import mongoose from "mongoose";

const pizzaSfSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    priceMD: {
        type: Number,
        required: true,
    },
    priceL: {
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: true,
    }
})

const pizzaSfitem = mongoose.model("PizzaSfItem", pizzaSfSchema)
export default pizzaSfitem;