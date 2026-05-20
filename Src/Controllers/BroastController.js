import broastItem from "../Models/BroastModel.js";

const postBroastItem = async (req, res) => {
    try {
        const postData = await broastItem.create(req.body);
        res.status(201).json({ message: "BroastItem has successfully Post", status: true })
        console.log("BroastItem data has Post", postData);

    } catch (error) {
        console.log("postBroastItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create broast item",
            status: false
        });
    }
}

const getBroastItem = async (req, res) => {
    try {
        const getData = await broastItem.find();
        res.status(200).json({ message: "BroastItem has successfully Get", status: true, data: getData })
        console.log("BroastItem data has Get", getData);
    } catch (error) {
        console.log("getBroastItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get broast items", status: false });
    }
}


const deleteBroastItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await broastItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Broast Item Data has deleted.." })
        console.log("Broast Item Data has deleted..")

    } catch (error) {
        console.log("deleteBroastItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete broast items", status: false });
    }
}

const putBroastItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await broastItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your Broast Data has Updated.." })
        console.log("UpdatedBroastItem controller error: 💥", error);


    } catch (error) {
        console.log("Update BroastItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update Broast items", status: false });
    }
}

const DetailPageBroastItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await broastItem.findById(id)
        res.status(201).json({ message: "Your Detail BroastItem  Data has Get..", data })
        console.log("Detail BroastItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail BroastItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail BroastItem   ", status: false });
    }
}


export {
    postBroastItem,
    getBroastItem,
    deleteBroastItem,
    putBroastItem,
    DetailPageBroastItem
}