import mongoose from "mongoose";

const burgerItemSchema = new mongoose.Schema({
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

const burgerItem = mongoose.model("BurgerItem", burgerItemSchema)
export default burgerItem