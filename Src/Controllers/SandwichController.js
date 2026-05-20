import sandwichitem from "../Models/SandwichModel.js";


const postSandwichItem = async (req, res) => {
    try {
        const postData = await sandwichitem.create(req.body);
        res.status(201).json({ message: "SandwichItem has successfully Post", status: true })
        console.log("SandwichItem data has Post", postData);

    } catch (error) {
        console.log("postSandwichItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create sandwich item",
            status: false
        });
    }
}

const getSandwichItem = async (req, res) => {
    try {
        const getData = await sandwichitem.find();
        res.status(200).json({ message: "SandwichItem has successfully Get", status: true, data: getData })
        console.log("SandwichItem data has Get", getData);
    } catch (error) {
        console.log("getSandwichItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get sandwich items", status: false });
    }
}


const deleteSandwichItem = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await sandwichitem.findByIdAndDelete(id)
        res.status(201).json({ message: "Sandwich Item Data has deleted.." })
        console.log("Sandwich Item Data has deleted..")

    } catch (error) {
        console.log("deleteSandwichItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete sandwich items", status: false });
    }
}

const putSandwichItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await sandwichitem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your SandwichItem Data has Updated.." })
        console.log("UpdatedSandwichItem controller error: 💥", error);


    } catch (error) {
        console.log("Update SandwichItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update SandwichItem  ", status: false });
    }
}

const DetailPageSandwichItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await sandwichitem.findById(id)
        res.status(201).json({ message: "Your Detail sandwichitem  Data has Get..", data })
        console.log("Detail sandwichitem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail sandwichitem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail sandwichitem   ", status: false });
    }
}

export {
    postSandwichItem,
    getSandwichItem,
    deleteSandwichItem,
    putSandwichItem,
    DetailPageSandwichItem
}