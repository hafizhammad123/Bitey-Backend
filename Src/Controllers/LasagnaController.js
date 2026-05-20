import lasagnaItem from "../Models/Lasagna.js";

const postLasagnaItem = async (req, res) => {
    try {
        const postData = await lasagnaItem.create(req.body);
        res.status(201).json({ message: "LasagnaItem has successfully Post", status: true })
        console.log("LasagnaItem data has Post", postData);

    } catch (error) {
        console.log("postLasagnaItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create lasagna item",
            status: false
        });
    }
}

const getLasagnaItem = async (req, res) => {
    try {
        const getData = await lasagnaItem.find();
        res.status(200).json({ message: "LasagnaItem has successfully Get", status: true, data: getData })
        console.log("LasagnaItem data has Get", getData);
    } catch (error) {
        console.log("getLasagnaItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get lasagna items", status: false });
    }
}


const lasagnaItemDelete = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await lasagnaItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Lasagna Item Data has deleted.." })
        console.log("Lasagna Item Data has deleted..")

    } catch (error) {
        console.log("delLasagnaItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete lasagna items", status: false });
    }
}



const putLasagnItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await lasagnaItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your LasagnItem  Data has Updated.." })
        console.log("UpdatedLasagnItem controller error: 💥", error);


    } catch (error) {
        console.log("Update LasagnItem  controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update LasagnItem ", status: false });
    }
}

const DetailPageLasagnaItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await lasagnaItem.findById(id)
        res.status(201).json({ message: "Your Detail LasagnaItem  Data has Get..", data })
        console.log("Detail LasagnaItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail LasagnaItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail LasagnaItem   ", status: false });
    }
}


export {
    postLasagnaItem,
    getLasagnaItem,
    lasagnaItemDelete,
    putLasagnItem,
    DetailPageLasagnaItem
}