import mongoose from "mongoose";


const DealItemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    itemDescription: {
        type: String,
        required: true,
    },

    image: {
        type: String,
        required: true,
    },

    
    drinkOptions: {
        type: [String],
        default: ["Pepsi", "7up", "Cola"]
    },

  
    // selectedDrink: {
    //     type: String,
    //     enum: ["Pepsi", "7up", "Cola"],
    //     default: "Pepsi"
    // }

})

const dealItem = mongoose.model("DealItems", DealItemSchema)
export default dealItem;