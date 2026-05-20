import rollItem from "../Models/RollModel.js";


const postRollItem = async (req, res) => {
    try {
        const postData = await rollItem.create(req.body);
        res.status(201).json({ message: "RollItem has successfully Post", status: true })
        console.log("RollItem data has Post", postData);

    } catch (error) {
        console.log("postRollItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create roll item",
            status: false
        });
    }
}

const getRollItem = async (req, res) => {
    try {
        const getData = await rollItem.find();
        res.status(200).json({ message: "RollItem has successfully Get", status: true, data: getData })
        console.log("RollItem data has Get", getData);
    } catch (error) {
        console.log("getRollItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get roll items", status: false });
    }
}


const deleteRollItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await rollItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Roll Item Data has deleted.." })
        console.log("Roll Item Data has deleted..")

    } catch (error) {
        console.log("deleteRollItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete roll items", status: false });
    }
}



const putRollItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await rollItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your RollItem Data has Updated.." })
        console.log("UpdatedRollItem controller error: 💥", error);


    } catch (error) {
        console.log("Update RollItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update RollItem  ", status: false });
    }
}


const DetailPageRollItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await rollItem.findById(id)
        res.status(201).json({ message: "Your Detail RollItem  Data has Get..", data })
        console.log("Detail RollItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail RollItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail RollItem   ", status: false });
    }
}


export {
    postRollItem,
    getRollItem,
    deleteRollItem,
    putRollItem,
    DetailPageRollItem
}