import mongoose from "mongoose";

const pizzaSchema = new mongoose.Schema({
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

const pizzaitem = mongoose.model("PizzaItem", pizzaSchema)
export default pizzaitem;