import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    title: {
        type: String,

    },
    price: {
        type: Number,

    },
    image: {
        type: String,
    },
    qty: {
        type: Number,
        default: 1,
    }
});

const orderSchema = new mongoose.Schema(
    {
        OrderItems: [orderItemSchema],

        fullName: {
            type: String,
            required: true,
        },

        email: {
            type: String,
        },

        mobile: {
            type: String,
            required: true,
        },

        altMobile: {
            type: String,
        },

        address: {
            type: String,
            required: true,
        },

        landmark: {
            type: String,
        },

        instruction: {
            type: String,
        },

        delivery: {
            type: Number,
            default: 0,
        },

        totalBill: {
            type: Number,
            required: true,
        },
        OrderType: {
            type: String
        },
        orderStatus: {
            type: String,

        },
        total: {
            type: String
        },
        isAccepted: {
            type: String,
            enum: ["false", "true", "","delivered"],
            default: ""
        },
        oderID: {
            type: String
        },
        isDelivery: {
            type: Boolean
        }
    },
    { timestamps: true }
);

export default mongoose.model("Order", orderSchema);