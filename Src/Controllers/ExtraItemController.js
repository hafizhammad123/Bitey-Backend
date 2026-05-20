import ExtraItem from "../Models/ExtraModal.js";

const postExtraItem = async (req, res) => {
    try {
        const postData = await ExtraItem.create(req.body);
        res.status(201).json({ message: "ExtraItem  has successfully Post", status: true })
        console.log("ExtraItem data has Post", postData);

    } catch (error) {
        console.log("postExtraItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create extra item",
            status: false
        });
    }
}

const getExtraItem = async (req, res) => {
    try {
        const getData = await ExtraItem.find();
        res.status(200).json({ message: "ExtraItem has successfully Get", status: true, data: getData })
        console.log("ExtraItem data has Get", getData);
    } catch (error) {
        console.log("getExtraItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get extra items", status: false });
    }
}


const deleteExtraItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await ExtraItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Extra Item Data has deleted.." })
        console.log("Extra Item Data has deleted..")

    } catch (error) {
        console.log("deleteExtraItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete extra items", status: false });
    }
}


const putExtraItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await ExtraItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your Extra Data has Updated.." })
        console.log("UpdatedExtraItem controller error: 💥", error);


    } catch (error) {
        console.log("Update ExtraItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update Extra items", status: false });
    }
}

const DetailPageExtraItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await ExtraItem.findById(id)
        res.status(201).json({ message: "Your Detail ExtraItem  Data has Get..", data })
        console.log("Detail ExtraItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail ExtraItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail ExtraItem   ", status: false });
    }
}

export {
    postExtraItem,
    getExtraItem,
    deleteExtraItem,
    putExtraItem,
    DetailPageExtraItem
}