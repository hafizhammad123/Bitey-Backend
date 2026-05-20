import pastaItem from "../Models/PastaModal.js";

const postPastaItem = async (req, res) => {
    try {
        const postData = await pastaItem.create(req.body);
        res.status(201).json({ message: "PastaItem has successfully Post", status: true })
        console.log("PastaItem data has Post", postData);

    } catch (error) {
        console.log("postPastaItem controller error: 💥", error);
        res.status(500).json({
            message: "Failed to create pasta item",
            status: false
        });
    }
}

const getPastaItem = async (req, res) => {
    try {
        const getData = await pastaItem.find();
        res.status(200).json({ message: "PastaItem has successfully Get", status: true, data: getData })
        console.log("PastaItem data has Get", getData);
    } catch (error) {
        console.log("getPastaItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to get pasta items", status: false });
    }
}


const pastaItemDelete = async (req, res) => {
    try {
        let { id } = req.params

        const deldata = await pastaItem.findByIdAndDelete(id)
        res.status(201).json({ message: "Pasta Item Data has deleted.." })
        console.log("Pasta Item Data has deleted..")

    } catch (error) {
        console.log("delPastaItem controller error: 💥", error);
        res.status(500).json({ message: "Failed to Delete pasta items", status: false });
    }
}

const putPastaItem = async (req, res) => {
    try {
        const { id } = req.params
        let updatedValue = req.body
        let updatedData = await pastaItem.findByIdAndUpdate(id, updatedValue)
        res.status(201).json({ message: "Your PastaItem   Data has Updated.." })
        console.log("UpdatedPastaItem controller error: 💥", error);


    } catch (error) {
        console.log("Update PastaItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Update PastaItem  ", status: false });
    }
}

const DetailPagePastaItem = async (req, res) => {
    try {
        const { id } = req.params

        let data = await pastaItem.findById(id)
        res.status(201).json({ message: "Your Detail PastaItem  Data has Get..", data })
        console.log("Detail PastaItem  controller error: 💥", error);


    } catch (error) {
        console.log("Detail PastaItem   controller error: 💥", error);
        res.status(500).json({ message: "Failed to Detail PastaItem   ", status: false });
    }
}

export {
    postPastaItem,
    getPastaItem,
    pastaItemDelete,
    putPastaItem,
    DetailPagePastaItem
}