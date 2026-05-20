import mongoose from "mongoose";


const PizzaSandwichSchema = new mongoose.Schema({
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

const PizzaSandwich = mongoose.model("PizzaSandwich", PizzaSandwichSchema)
export default PizzaSandwich