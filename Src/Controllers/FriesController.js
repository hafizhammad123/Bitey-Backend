import friesItem from "../Models/FriesModal.js";

const postFriesItem = async (req, res) => {
    try {
        const postData = await friesItem.create(req.body);
        res.status(201).json({ message: "FriesItem has successfully Post", status: true })
        console.log("FriesItem data has Post", postData);

    } catch (error) {
        console.log("postFriesItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create fries item",
            status: false
        });
    }
}

const getFriesItem = async (req, res) => {
    try {
        const getData = await friesItem.find();
        res.status(200).json({ message: "FriesItem has successfully Get", status: true, data: getData })
        console.log("FriesItem data has Get", getData);
    } catch (error) {
        console.log("getFriesItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get fries items", status: false });
    }
}


const friesItemDelete = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await friesItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Fries Item Data has deleted.." })
        console.log("Fries Item Data has deleted..")

    } catch (error) {
        console.log("delFriesItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete fries items", status: false });
    }
}

const putFiresItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await friesItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your FiresItem Data has Updated.." })
        console.log("UpdatedFiresItem controller error: 💥", error);


    } catch (error) {
        console.log("Update FiresItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update Fires items", status: false });
    }
}

const DetailPageFriesItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await friesItem.findById(id)
        res.status(201).json({ message: "Your Detail FriesItem  Data has Get..", data })
        console.log("Detail FriesItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail FriesItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail FriesItem   ", status: false });
    }
}

export {
    postFriesItem,
    getFriesItem,
    friesItemDelete,
    putFiresItem,
    DetailPageFriesItem
}