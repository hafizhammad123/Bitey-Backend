import { log } from "console";
import popularItem from "../Models/PopularItemModel.js";


const postPopularItem = async (req, res) => {
    try {
        const postData = await popularItem.create(req.body);
        res.status(201).json({ message: "PopularItem has successfully Post", status: true })
        console.log("PopularItem data has Post", postData);

    } catch (error) {
        console.log("postPopularItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create popular item",
            status: false
        });
    }
}


const getPopularItem = async (req, res) => {
    try {
        const getData = await popularItem.find();
        res.status(200).json({ message: "PopularItem has successfully Get", status: true, data: getData })
        console.log("PopularItem data has Get", getData);
    } catch (error) {
        console.log("getPopularItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get popular items", status: false });
    }
}

const delPopularItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await popularItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Popular Item Data has deleted.." })
        console.log("Popular Item Data has deleted..")

    } catch (error) {
        console.log("delPopularItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete popular items", status: false });
    }
}


const putPopularItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await popularItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your PopularItem Data has Updated.." })
        console.log("UpdatedPopularItem controller error: 💥", error);


    } catch (error) {
        console.log("Update PopularItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update PopularItem  ", status: false });
    }
}

const DetailPagePopularItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await popularItem.findById(id)
        res.status(201).json({ message: "Your Detail PopularItem Data has Get..", data })
        console.log("Detail PopularItem controller error: 💥", error);


    } catch (error) {
        console.log("Detail PopularItem  controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail PopularItem  ", status: false });
    }
}


export {
    postPopularItem,
    getPopularItem,
    delPopularItem,
    putPopularItem,
    DetailPagePopularItem
}