import dealItem from "../Models/DealModel.js";

const postDealItem = async (req, res) => {
    try {
        const postData = await dealItem.create(req.body);
        res.status(201).json({ message: "DealItem has successfully Post", status: true })
        console.log("DealItem data has Post", postData);

    } catch (error) {
        console.log("postDealItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create deal item",
            status: false
        });
    }
}

const getDealItem = async (req, res) => {
    try {
        const getData = await dealItem.find();
        res.status(200).json({ message: "DealItem has successfully Get", status: true, data: getData })
        console.log("DealItem data has Get", getData);
    } catch (error) {
        console.log("getDealItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get deal items", status: false });
    }
}


const dealiteamDelete = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await dealItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Deal Item Data has deleted.." })
        console.log("Deal Item Data has deleted..")

    } catch (error) {
        console.log("delDealItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete deal items", status: false });
    }
}


const putDealItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await dealItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your Deal Data has Updated.." })
        console.log("UpdatedDealtItem controller error: 💥", error);


    } catch (error) {
        console.log("Update DealItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update Deal items", status: false });
    }
}


const DetailPageDealItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await dealItem.findById(id)
        res.status(201).json({ message: "Your Detail DealItem Data has Get..", data })
        console.log("Detail DealItem controller error: 💥", error);


    } catch (error) {
        console.log("Detail DealItem  controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail DealItem  ", status: false });
    }
}


export {
    postDealItem,
    getDealItem,
    dealiteamDelete,
    putDealItem,
    DetailPageDealItem
}