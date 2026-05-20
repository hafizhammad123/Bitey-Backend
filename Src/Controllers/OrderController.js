import OrderModal from "../Models/OrderModal.js";
import { getIO } from "../../Socket.js";

const postOrder = async (req, res) => {
    try {
        let respose = await OrderModal.create(req.body)

        res.status(201).json({
            message: "Your Order Successfuly Send..",
            status: true
        })

        const io = getIO();
        io.emit("newOrder", respose);

    } catch (error) {
        console.log(error);
    }
}


const getOrder = async (req, res) => {
    try {
        let respose = await OrderModal.find()
        console.log(respose);
        res.status(201).json({ message: "Your Order Successfuly Send..", status: true, respose })

    } catch (error) {
        console.log("get Order controller error: 💥", error);
        res.status(500).json({ message: "Failed to get Order ", status: false });
    }
}

const putOrder = async (req, res) => {
    try {
        let { id } = req.params
        let respose = await OrderModal.findByIdAndUpdate(id, req.body, { new: true })
        console.log(respose);
        res.status(201).json({ message: "Your Order Successfuly Send..", status: true, respose })

        const io = getIO();
        io.emit("userUpdated", respose);

    } catch (error) {
        console.log("put Order controller error: 💥", error);
        res.status(500).json({ message: "Failed to put Order ", status: false });
    }
}

const detailOrder = async (req, res) => {
    try {

        let { id } = req.params;

        let response = await OrderModal.findOne({ oderID: id });

        console.log("callllllllllllllllll ==========>>> " + response);

        res.status(200).json({
            message: "Your DetailOrder Successfully Send..",
            status: true,
            response
        });

    } catch (error) {

        console.log("get Order controller error: 💥", error);

        res.status(500).json({
            message: "Failed to get DetailOrder",
            status: false
        });
    }
}


const detailOrderMUl = async (req, res) => {
    try {

        let { id } = req.params;

        let response = await OrderModal.findById(id);

        console.log("callllllllllllllllll ==========>>> " + response);

        res.status(200).json({
            message: "Your DetailOrder Successfully Send..",
            status: true,
            response
        });

    } catch (error) {

        console.log("get Order controller error: 💥", error);

        res.status(500).json({
            message: "Failed to get DetailOrder",
            status: false
        });
    }
}

export {
    postOrder, getOrder, putOrder, detailOrder,detailOrderMUl
}